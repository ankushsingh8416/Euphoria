# Euphoria - The Future of AI-Powered E-Commerce 🚀

Welcome to **Euphoria**, a cutting-edge AI-driven e-commerce platform that redefines online shopping with advanced search, AI assistance, secure transactions, and seamless user experience. Built with **Next.js, Tailwind CSS, MongoDB, NextAuth, and Razorpay**, Euphoria offers a **fast, smart, and secure** shopping environment.

## 🌟 Key Features

### 🔍 Smart & Instant Search (Powered by Algolia)
Experience ultra-fast and precise product searches with **real-time filtering, autocomplete, and category-based recommendations**, making product discovery effortless.

### 🤖 AI-Powered Shopping Assistant
Our AI chatbot enhances user experience by providing **instant product recommendations, answering queries, and guiding users through their shopping journey.**

### 🛒 Wishlist & Add to Cart
- **Wishlist:** Save your favorite products and purchase them later.
- **Add to Cart:** Easily select products and proceed to checkout smoothly.

### 💳 Secure & Flexible Payments (Powered by Razorpay)
Enjoy secure transactions with multiple payment options, including **UPI, credit/debit cards, net banking, and digital wallets.**

### 🎟️ Exclusive Discounts (Coupon Code: "ROYAL15")
As a special offer for our social media users, use **"ROYAL15"** at checkout to get **15% OFF** on your purchase! 🎉

### 🔐 NextAuth-Based Secure Authentication
Euphoria ensures a **secure and encrypted login system** with multiple authentication methods, including email/password and social logins.

### 📊 Admin Dashboard with Sales Insights
A powerful **OTP-secured** admin panel featuring:
- **Total Sales Overview** with graphical analysis
- **Real-time income, loss, and profit tracking**
- **User, order, and product management** in one place

### 🛍️ AI-Generated Product Descriptions
Automatically create **engaging and SEO-friendly product descriptions**, saving time while improving search visibility.

### 🎯 Advanced Product Filters & Sorting
Users can refine searches with:
✔️ Category  
✔️ Price Range  
✔️ Color  
✔️ Size  
✔️ Brand  
✔️ Sort by Popularity, Price, and New Arrivals  

### 📤 One-Click Product Sharing
Easily **share your favorite products** with friends and family via **social media, email, or direct links.**

### ✨ Profile Management
Users can **update their profile picture, email, name, and password** seamlessly for a personalized experience.

### 📥 Easy Product Upload for Admins
Admins can **add new products with images, descriptions, and categories** in a simple and intuitive interface.

### 🧠 Dynamic Product Recommendations
"You May Also Like" on product pages, "Complete Your Look" in the cart and "Recommended For You" on the home page.
`/api/recommendations` blends **content similarity** (category, collection, brand, colour, price) with the shopper's
**recently viewed** items, **frequently-bought-together** signals from paid orders and overall **popularity**.
With no history it falls back to **Trending Now**. Scoring lives in `lib/recommend.js`.

## ⚙️ Setup
```bash
cp .env.example .env     # fill in every value
npm install
npm run seed             # optional: adds a 51-product demo catalog with Unsplash photos (never overwrites)
npm test                 # recommender + payment logic tests
npm run dev
```
Admin login (`/cpanel/login`) only sends OTPs to addresses listed in `ADMIN_EMAILS`.

## 🛠️ Tech Stack
Euphoria is built with modern web technologies:
- **Frontend:** Next.js, Tailwind CSS, ShadCN
- **Backend:** Node.js, Express.js, MongoDB
- **Authentication:** NextAuth
- **Search Engine:** Algolia
- **Payments:** Razorpay
- **Hosting & Images:** Cloudinary

## 🚀 Live Demo & Video
🌐 **Live Site:** [Your Website URL]  
🎥 **Demo Video:** [Your Video URL]  

## 📢 Follow Us & Stay Updated
For the latest updates, offers, and announcements, follow us on social media!  
#Euphoria #AIShopping #SmartCommerce #SeamlessExperience #NextGenEcommerce #ShopNow 🚀

