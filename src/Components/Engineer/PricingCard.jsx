import React, { useState } from 'react';
import { DollarSign } from 'lucide-react'; // Import an icon for the price

const PricingCard = () => {
  const [selectedPrice, setSelectedPrice] = useState('hourly'); // Default pricing type

  // Sample pricing data
  const pricingOptions = {
    hourly: { price: 50, label: 'Hourly' },
    weekly: { price: 300, label: 'Weekly' },
    monthly: { price: 1200, label: 'Monthly' },
    perProject: { price: 500, label: 'Per Project' }, // New pricing option
  };

  const errorsResolved = 5; // Example number of errors resolved after sales

  return (
    <div className="max-w-md mx-auto bg-[var(--bg-color)] shadow-lg rounded-lg overflow-hidden mt-8 transition-transform duration-300 hover:shadow-2xl">
      <div className="p-6">
        <h3 className="text-3xl font-heading text-[var(--text-color)] mb-6 text-center">Engineer Pricing</h3>

        <div className="flex justify-between mb-6">
          {Object.entries(pricingOptions).map(([key, { label }]) => (
            <button
              key={key}
              onClick={() => setSelectedPrice(key)}
              className={`flex-1 py-3 mx-1 rounded-lg transition duration-300 
                ${selectedPrice === key ? 'bg-[var(--primary-color)] text-[var(--button-text-color)] shadow-lg transform scale-105' : 'bg-gray-200 text-[var(--text-color)]'}
                hover:bg-[var(--hover-color)] hover:text-[var(--button-text-color)] font-semibold`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6 text-center">
          <DollarSign className="w-12 h-12 mx-auto text-[var(--primary-color)] mb-2" />
          <p className="text-4xl font-bold mb-2">
            <span className="text-[var(--primary-color)]">${pricingOptions[selectedPrice].price}</span>
            <span className="text-lg"> / {pricingOptions[selectedPrice].label}</span>
          </p>
          <p className="text-sm text-[var(--text-color)]">
            You will resolve <strong>{errorsResolved}</strong> issues after purchase.
          </p>
        </div>

        <div className="mt-8">
          <button
            className="w-full bg-[var(--primary-color)] text-[var(--button-text-color)] py-3 rounded-lg transition duration-300 hover:bg-[var(--hover-color)] focus:outline-none font-semibold"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingCard;
