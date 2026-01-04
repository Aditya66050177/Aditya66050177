import React, { useState } from 'react';
import './App.css';

const plans = [
  {
    planName: 'Basic',
    price: 199,
    dataLimit: '1 GB/day',
    validity: 28,
    planStatus: 'Active',
  },
  {
    planName: 'Standard',
    price: 399,
    dataLimit: '2 GB/day',
    validity: 56,
    planStatus: 'Active',
  },
  {
    planName: 'Premium',
    price: 599,
    dataLimit: '3 GB/day',
    validity: 84,
    planStatus: 'Expired',
  },
];

function App() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [message, setMessage] = useState('');

  const handleRecharge = async (plan) => {
    setSelectedPlan(plan);

    try {
      const response = await fetch('/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: 'testuser', // Hardcoded for now
          planName: plan.planName,
          duration: plan.validity,
        }),
      });

      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      setMessage('Error subscribing to the plan.');
      console.error('Error:', error);
    }
  };

  return (
    <div className="App">
      <h1>Mobile Recharge Plans</h1>
      <div className="plan-list">
        {plans.map((plan) => (
          <div key={plan.planName} className="plan">
            <h2>{plan.planName}</h2>
            <p>Price: ₹{plan.price}</p>
            <p>Data: {plan.dataLimit}</p>
            <p>Validity: {plan.validity} days</p>
            <p>Status: {plan.planStatus}</p>
            <button onClick={() => handleRecharge(plan)}>Recharge</button>
          </div>
        ))}
      </div>
      {selectedPlan && (
        <div className="selected-plan">
          <h2>Selected Plan Details</h2>
          <p>Name: {selectedPlan.planName}</p>
          <p>Price: ₹{selectedPlan.price}</p>
          <p>Data: {selectedPlan.dataLimit}</p>
          <p>Validity: {selectedPlan.validity} days</p>
        </div>
      )}
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;
