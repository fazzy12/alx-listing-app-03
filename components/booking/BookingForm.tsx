// components/booking/BookingForm.tsx
import React from 'react';

/**
 * Reusable input field component for consistent styling
 */
const InputField: React.FC<{ label: string; type: string; placeholder?: string }> = ({ label, type, placeholder }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="border border-gray-300 p-3 w-full rounded-lg bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500 transition duration-150"
    />
  </div>
);

const BookingForm: React.FC = () => (
  <div className="bg-white p-6 shadow-xl rounded-xl border border-gray-100">
    <h2 className="text-2xl font-bold text-gray-800 mb-6">Enter Your Details</h2>

    <form onSubmit={(e) => e.preventDefault()}>
      {/* Contact Information */}
      <section className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 border-b border-gray-200 pb-2 mb-4">Contact Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="First Name" type="text" />
          <InputField label="Last Name" type="text" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <InputField label="Email" type="email" />
          <InputField label="Phone Number" type="tel" />
        </div>
      </section>

      {/* Payment Information */}
      <section className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 border-b border-gray-200 pb-2 mb-4">Payment Information</h3>
        <div className="mt-4">
          <InputField label="Card Number" type="text" placeholder="XXXX XXXX XXXX XXXX" />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <InputField label="Expiration Date" type="text" placeholder="MM/YY" />
          <InputField label="CVV" type="text" placeholder="123" />
        </div>
      </section>

      {/* Billing Address */}
      <section className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 border-b border-gray-200 pb-2 mb-4">Billing Address</h3>
        <div className="mt-4">
          <InputField label="Street Address" type="text" />
        </div>
        <div className="mt-4">
          <InputField label="Apt/Suite" type="text" placeholder="Optional" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <InputField label="City" type="text" />
          <InputField label="State" type="text" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <InputField label="Zip Code" type="text" />
          <InputField label="Country" type="text" />
        </div>
      </section>

      {/* Submit Button */}
      <button className="mt-6 bg-emerald-600 text-white py-3 px-4 rounded-lg w-full text-lg font-medium hover:bg-emerald-700 transition duration-150 shadow-md">
        Confirm & Pay
      </button>
    </form>
  </div>
);

export default BookingForm;