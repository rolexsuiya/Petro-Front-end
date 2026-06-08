// src/FuelRates.js
import React from 'react';
import { fuelRate_style } from './style';

function FuelRates() {
  return (
    <div style={fuelRate_style.rateDashboard}>
      <div style={fuelRate_style.rateHeader_h2}>
        Rate (Petrol/Diesel)
        <button style={fuelRate_style.addRateBtn}>Add Rate</button>
      </div>

      <div style={fuelRate_style.rateDate}>Today's Rate (28/06/2022)</div>

      <div style={fuelRate_style.rateCards}>
        <div style={fuelRate_style.rateCard}>
          <div style={fuelRate_style.rateCardTitle}>Petrol (₹/L)</div>
          <div style={fuelRate_style.rateCardValue}>
            ₹ 96.72 <span style={fuelRate_style.rateCardUnit}>per litre</span>
          </div>
          <div style={fuelRate_style.rateCardIcon}>
            <img src="https://via.placeholder.com/40" alt="Petrol" />
          </div>
        </div>

        <div style={fuelRate_style.rateCard}>
          <div style={fuelRate_style.rateCardTitle}>Diesel (₹/L)</div>
          <div style={fuelRate_style.rateCardValue}>
            ₹ 89.62 <span style={fuelRate_style.rateCardUnit}>per litre</span>
          </div>
          <div style={fuelRate_style.rateCardIcon}>
            <img src="https://via.placeholder.com/40" alt="Diesel" />
          </div>
        </div>

        <div style={fuelRate_style.rateCard}>
          <div style={fuelRate_style.rateCardTitle}>CNG (₹/KG)</div>
          <div style={fuelRate_style.rateCardValue}>
            ₹ 75.61 <span style={fuelRate_style.rateCardUnit}>per Kg</span>
          </div>
          <div style={fuelRate_style.rateCardIcon}>
            <img src="https://via.placeholder.com/40" alt="CNG" />
          </div>
        </div>
      </div>
    </div>
  );
}

export { FuelRates };

