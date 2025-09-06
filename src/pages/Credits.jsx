import React, { useState } from 'react';
import { getCreditBalance, transferCredits } from '../services/api';

function Credits() {
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState(null);
  const [transferData, setTransferData] = useState({ to: '', amount: '' });

  const checkBalance = async () => {
    try {
      const result = await getCreditBalance(address);
      setBalance(result);
    } catch (error) {
      alert('Error checking balance: ' + error.message);
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    try {
      await transferCredits({
        from: address,
        to: transferData.to,
        amount: transferData.amount
      });
      alert('Credits transferred successfully!');
      checkBalance();
    } catch (error) {
      alert('Error transferring credits: ' + error.message);
    }
  };

  return (
    <div className="page">
      <h2>Carbon Credits Management</h2>
      
      <div className="balance-section">
        <h3>Check Balance</h3>
        <div className="form-group">
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter wallet address"
          />
          <button onClick={checkBalance}>Check Balance</button>
        </div>
        
        {balance && (
          <div className="balance-result">
            <p><strong>Address:</strong> {balance.address}</p>
            <p><strong>Balance:</strong> {balance.balance} {balance.symbol}</p>
          </div>
        )}
      </div>
      
      <div className="transfer-section">
        <h3>Transfer Credits</h3>
        <form onSubmit={handleTransfer} className="form">
          <div className="form-group">
            <label>To Address</label>
            <input
              type="text"
              value={transferData.to}
              onChange={(e) => setTransferData({...transferData, to: e.target.value})}
              placeholder="0x..."
              required
            />
          </div>
          
          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              value={transferData.amount}
              onChange={(e) => setTransferData({...transferData, amount: e.target.value})}
              required
            />
          </div>
          
          <button type="submit">Transfer Credits</button>
        </form>
      </div>
    </div>
  );
}

export default Credits;