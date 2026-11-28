'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';

declare global {
  interface Window {
    Razorpay: any;
  }
}

const RazorpayPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('bookingId');
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState<any>(null);
  
  useEffect(() => {
    // Load Razorpay script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    
    // Fetch booking details
    if (bookingId) {
      fetchBookingDetails();
    }
    
    return () => {
      document.body.removeChild(script);
    };
  }, [bookingId]);
  
  const fetchBookingDetails = async () => {
    try {
      const response = await axios.get(`/api/booking/${bookingId}`);
      if (response.data.success) {
        setBooking(response.data.data);
      }
    } catch (error) {
      toast.error('Failed to fetch booking details');
    }
  };
  
  const initiatePayment = async () => {
    if (!booking) return;
    
    setLoading(true);
    
    try {
      // Create Razorpay order
      const orderResponse = await axios.post('/api/razorpay/create-order', {
        amount: booking.totalPrice,
        bookingId: booking._id
      });
      
      const { orderId, amount, currency } = orderResponse.data;
      
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: amount,
        currency: currency,
        name: booking.hotelName,
        description: `Booking for ${booking.roomType}`,
        order_id: orderId,
        handler: async function (response: any) {
          // Verify payment
          const verifyResponse = await axios.post('/api/razorpay/verify-payment', {
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
            bookingId: booking._id
          });
          
          if (verifyResponse.data.success) {
            toast.success('Payment successful!');
            router.push(`/booking-confirmation/${booking._id}`);
          } else {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: booking.userName,
          email: booking.userEmail,
          contact: booking.userMobile
        },
        theme: {
          color: '#3399cc'
        }
      };
      
      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
      
      paymentObject.on('payment.failed', function (response: any) {
        toast.error('Payment failed. Please try again.');
        setLoading(false);
      });
      
    } catch (error) {
      console.error('Payment error:', error);
      toast.error('Failed to initiate payment');
      setLoading(false);
    }
  };
  
  if (!booking) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }
  
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Complete Your Booking</h1>
      
      <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">{booking.hotelName}</h2>
        <div className="space-y-2">
          <p><strong>Room Type:</strong> {booking.roomType}</p>
          <p><strong>Check-in:</strong> {new Date(booking.startDate).toLocaleDateString()}</p>
          <p><strong>Check-out:</strong> {new Date(booking.endDate).toLocaleDateString()}</p>
          <p><strong>Guests:</strong> {booking.guestAdults} Adults, {booking.guestChildren} Children</p>
          <p className="text-2xl font-bold mt-4">Total: ₹{booking.totalPrice}</p>
        </div>
      </div>
      
      <button
        onClick={initiatePayment}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Pay Now'}
      </button>
    </div>
  );
};

export default RazorpayPage;
