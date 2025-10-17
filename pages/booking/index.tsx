// pages/booking/index.tsx
import React from "react";
import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import CancellationPolicy from "@/components/booking/CancellationPolicy";

const BookingPage: React.FC = () => {
  // Mock booking details as requested
  const bookingDetails = {
    propertyName: "Villa Arrecife Beach House",
    price: 7500, // Price per night
    bookingFee: 65,
    totalNights: 3,
    startDate: "24 August 2024",
  };

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Complete Your Booking</h1>

      {/* Main layout with responsive grid: Form and Policy on left, Summary on right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (lg:col-span-2) */}
        <div className="lg:col-span-2">
          <BookingForm />
          
          {/* Cancellation Policy and Ground Rules go below the form */}
          <CancellationPolicy />
        </div>

        {/* Right Column (lg:col-span-1) - Order Summary */}
        <div className="lg:col-span-1">
          <OrderSummary bookingDetails={bookingDetails} />
        </div>
      </div>
    </div>
  );
};

export default BookingPage;