import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Otp from "@/models/Otp";
import { ADMIN_COOKIE } from "@/lib/auth";

const OTP_EXPIRY = 10 * 60 * 1000; // 10 minutes
const RESEND_COOLDOWN = 60 * 1000;
const MAX_ATTEMPTS = 5;
const SESSION_SECONDS = 24 * 60 * 60;

// Only these addresses can ever receive an admin OTP.
const adminEmails = () =>
  (process.env.ADMIN_EMAILS || "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);

const transporter = () =>
  nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

// Function to send OTP via email
const sendOTP = async (email) => {
  try {
    if (!email || !email.includes("@")) {
      return { success: false, message: "Valid email is required" };
    }
    // Same answer for unknown emails so the admin list can't be probed.
    const generic = { success: true, message: "If this email is authorized, an OTP has been sent" };
    if (!adminEmails().includes(email)) return generic;

    await dbConnect();
    const existing = await Otp.findOne({ email });
    if (existing && Date.now() - existing.sentAt.getTime() < RESEND_COOLDOWN) {
      return { success: false, message: "Please wait a minute before requesting another OTP." };
    }

    const otp = String(randomInt(100000, 1000000));
    await Otp.findOneAndUpdate(
      { email },
      {
        codeHash: await bcrypt.hash(otp, 10),
        attempts: 0,
        sentAt: new Date(),
        expiresAt: new Date(Date.now() + OTP_EXPIRY),
      },
      { upsert: true }
    );

    // Send email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP for Admin Login",
      html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>OTP Verification</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333333;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
          }
          .container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border: 1px solid #e1e1e1;
            border-radius: 8px;
            overflow: hidden;
          }
          .header {
            width: 100%;
            text-align: center;
            background-color: #1E381E;
            padding: 20px;
          }
          .header img {
            max-width: 100%;
            height: auto;
            border-radius: 4px;
          }
          .content {
            padding: 30px;
            text-align: center;
          }
          .otp-container {
            margin: 30px 0;
            padding: 20px;
            background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
            border-radius: 10px;
            border: 2px dashed #1E381E;
          }
          .otp {
            font-size: 36px;
            font-weight: bold;
            letter-spacing: 8px;
            color: #1E381E;
            font-family: 'Courier New', monospace;
          }
          .footer {
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #999999;
            background-color: #f7f7f7;
            border-top: 1px solid #e1e1e1;
          }
          .button {
            display: inline-block;
            padding: 12px 30px;
            background-color: #1E381E;
            color: white !important;
            text-decoration: none;
            border-radius: 6px;
            margin-top: 20px;
            font-weight: bold;
            transition: background-color 0.3s;
          }
          .button:hover {
            background-color: #2d5a2d;
          }
          .warning {
            color: #d32f2f;
            font-size: 14px;
            margin-top: 15px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2 style="color: white; margin: 0;">Admin Verification</h2>
          </div>
          <div class="content">
            <h2 style="color: #1E381E;">Verification Code</h2>
            <p>Hello,</p>
            <p>You've requested to log in to the admin panel. Please use the following one-time password (OTP) to complete your login:</p>
            
            <div class="otp-container">
              <div class="otp">${otp}</div>
            </div>
            
            <p><strong>This code will expire in 10 minutes.</strong></p>
            <p class="warning">⚠️ If you didn't request this code, please ignore this email and ensure your account is secure.</p>
            
            <a href="https://euphoria-cloth.vercel.app/cpanel/login" class="button">Go to Admin Login</a>
          </div>
          <div class="footer">
            <p>&copy; 2025 Euphoria. All rights reserved.</p>
            <p>This is an automated message, please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
      `,
      text: `Your OTP for admin login is: ${otp}. This code will expire in 10 minutes.`,
    };

    await transporter().sendMail(mailOptions);
    return generic;
  } catch (error) {
    console.error("Error sending OTP:", error);
    return { success: false, message: "Failed to send OTP. Please try again." };
  }
};

const verifyOTP = async (email, otp) => {
  await dbConnect();
  const stored = await Otp.findOne({ email });

  if (!stored || stored.expiresAt.getTime() < Date.now()) {
    return { success: false, message: "OTP expired or not found. Please request a new one." };
  }
  if (stored.attempts >= MAX_ATTEMPTS) {
    await stored.deleteOne();
    return { success: false, message: "Too many attempts. Please request a new OTP." };
  }
  if (!(await bcrypt.compare(String(otp).trim(), stored.codeHash))) {
    await Otp.updateOne({ _id: stored._id }, { $inc: { attempts: 1 } });
    return { success: false, message: "Invalid OTP. Please check and try again." };
  }

  await stored.deleteOne();
  const token = jwt.sign({ email, isAdmin: true }, process.env.JWT_SECRET, {
    expiresIn: SESSION_SECONDS,
  });
  return { success: true, message: "OTP verified successfully", token };
};

export async function POST(req) {
  try {
    const { action, email: rawEmail, otp } = await req.json();
    const email = String(rawEmail || "").trim().toLowerCase();

    if (action === "logout") {
      const res = NextResponse.json({ success: true });
      res.cookies.delete(ADMIN_COOKIE);
      return res;
    }

    if (action === "send") {
      if (!email) {
        return NextResponse.json({ success: false, message: "Email is required" }, { status: 400 });
      }
      const result = await sendOTP(email);
      return NextResponse.json(result, { status: result.success ? 200 : 400 });
    }

    if (action === "verify") {
      if (!email || !otp) {
        return NextResponse.json(
          { success: false, message: "Email and OTP are required" },
          { status: 400 }
        );
      }
      const result = await verifyOTP(email, otp);
      const res = NextResponse.json(result, { status: result.success ? 200 : 400 });
      if (result.success) {
        res.cookies.set(ADMIN_COOKIE, result.token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: SESSION_SECONDS,
        });
      }
      return res;
    }

    return NextResponse.json({ success: false, message: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("OTP route error:", error);
    return NextResponse.json({ success: false, message: "Server error occurred" }, { status: 500 });
  }
}
