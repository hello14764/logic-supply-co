"use client";

import { useState, useMemo } from "react";

interface PriceTier {
  min_qty: number;
  max_qty: number | null;
  unit_price: number;
  decoration_fee: number;
}

interface PriceCalculatorProps {
  productId: string;
  basePrice: number;
  priceTiers: PriceTier[];
}

export default function PriceCalculator({
  productId: _productId,
  basePrice,
  priceTiers,
}: PriceCalculatorProps) {
  const [quantity, setQuantity] = useState(12);

  // Find applicable price tier
  const tier = useMemo(() => 
    priceTiers.find(
      (t) => quantity >= t.min_qty && (t.max_qty === null || quantity <= t.max_qty)
    ), [quantity, priceTiers]);

  const unitPrice = tier ? Number(tier.unit_price) : basePrice;
  const decorationFee = tier ? Number(tier.decoration_fee) : 0;
  const total = quantity * (unitPrice + decorationFee);

  // Calculate savings
  const savings = quantity > 1 ? ((basePrice - unitPrice) * quantity).toFixed(2) : "0";

  return (
    <div className="glass-card p-6 space-y-6">
      <h3 className="text-lg font-semibold text-white">Bulk Pricing Calculator</h3>
      
      {/* Quantity Slider */}
      <div>
        <label className="block text-sm text-gray-400 mb-2">
          Quantity: <span className="text-white font-semibold text-lg">{quantity}</span>
        </label>
        <input
          type="range"
          min="1"
          max="500"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#FF6B35]"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>1</span>
          <span>500+</span>
        </div>
      </div>

      {/* Price Display */}
      <div className="space-y-3">
        <div className="flex justify-between text-gray-400">
          <span>Unit Price:</span>
          <span>${unitPrice.toFixed(2)}</span>
        </div>
        
        {decorationFee > 0 && (
          <div className="flex justify-between text-gray-400">
            <span>Decoration Fee:</span>
            <span>${decorationFee.toFixed(2)}</span>
          </div>
        )}
        
        <div className="border-t border-gray-700 pt-3 flex justify-between text-white">
          <span className="font-semibold">Total:</span>
          <span className="font-bold text-xl text-[#FF6B35]">${total.toFixed(2)}</span>
        </div>

        {Number(savings) > 0 && (
          <div className="bg-green-900/30 border border-green-800 rounded-lg p-3 text-center">
            <span className="text-green-400 text-sm">
              You save ${savings} with bulk pricing! 🎉
            </span>
          </div>
        )}
      </div>

      {/* Tier Indicator */}
      <div className="text-xs text-gray-500">
        {priceTiers.map((tier, i) => (
          <span key={i} className={quantity >= tier.min_qty && (tier.max_qty === null || quantity <= tier.max_qty) ? "text-[#FF6B35] font-semibold" : ""}>
            {tier.min_qty}{tier.max_qty ? `-${tier.max_qty}` : "+"}: ${tier.unit_price}
            {i < priceTiers.length - 1 ? " | " : ""}
          </span>
        ))}
      </div>
    </div>
  );
}
