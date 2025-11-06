import React, { useState, useEffect } from 'react';
import { getMarketplaceListings, purchaseCredits, getUserWallet, getUserPortfolio, getTransactionHistory, getPortfolioAnalytics, transferCredits, retireCredits } from '../services/api';
import web3Service from '../services/web3';

function BuyerDashboard() {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [listings, setListings] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState({});
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [usdcBalance, setUsdcBalance] = useState('0');
  const [bccBalance, setBccBalance] = useState('0');
  const [transferForm, setTransferForm] = useState({ projectId: '', amount: '', walletAddress: '' });
  const [retireForm, setRetireForm] = useState({ projectId: '', amount: '', reason: '' });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    await Promise.all([
      fetchListings(),
      fetchWallet(),
      fetchPortfolio(),
      fetchTransactions(),
      fetchAnalytics()
    ]);
  };

  const fetchListings = async () => {
    try {
      const data = await getMarketplaceListings();
      setListings(data.listings || []);
    } catch (error) {
      console.error('Error fetching listings:', error);
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchWallet = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const data = await getUserWallet(user.id, 'buyer');
      setWallet(data.wallet || {});
    } catch (error) {
      console.error('Error fetching wallet:', error);
      setWallet({});
    }
  };

  const fetchPortfolio = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const data = await getUserPortfolio(user.id);
      console.log('Portfolio data received:', data);
      setPortfolio(data || []);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
      setPortfolio([]);
    }
  };

  const fetchTransactions = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const data = await getTransactionHistory(user.id);
      setTransactions(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      setTransactions([]);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const data = await getPortfolioAnalytics(user.id);
      console.log('Analytics data received:', data);
      setAnalytics(data || {});
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setAnalytics({
        totalCredits: 0,
        totalInvestment: 0,
        co2Offset: 0,
        treesEquivalent: 0,
        projectCount: 0
      });
    }
  };

  const handlePurchase = async (listingId, amount, totalPrice) => {
    if (!walletConnected) {
      alert('Please connect your wallet first');
      return;
    }
    
    setPurchasing(prev => ({ ...prev, [listingId]: true }));
    
    try {
      // Use web3Service for blockchain transaction + database update
      const txHash = await web3Service.buyCredits(listingId, amount, totalPrice);
      
      await fetchAllData();
      await updateBalances(); // Refresh balances after purchase
      alert(`Credits purchased successfully! Transaction: ${txHash}`);
    } catch (error) {
      console.error('Purchase error:', error);
      alert('Purchase failed: ' + error.message);
    } finally {
      setPurchasing(prev => ({ ...prev, [listingId]: false }));
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      await transferCredits({
        fromUserId: user.id,
        toWalletAddress: transferForm.walletAddress,
        projectId: transferForm.projectId,
        amount: parseInt(transferForm.amount)
      });
      
      await fetchAllData();
      setTransferForm({ projectId: '', amount: '', walletAddress: '' });
      alert('Credits transferred successfully!');
    } catch (error) {
      alert('Transfer failed: ' + error.message);
    }
  };

  const handleRetire = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      console.log('Retiring credits:', {
        userId: user.id,
        projectId: retireForm.projectId,
        amount: parseInt(retireForm.amount),
        reason: retireForm.reason
      });
      
      const result = await retireCredits({
        userId: user.id,
        projectId: retireForm.projectId,
        amount: parseInt(retireForm.amount),
        reason: retireForm.reason
      });
      
      console.log('Retire result:', result);
      
      await fetchAllData();
      setRetireForm({ projectId: '', amount: '', reason: '' });
      alert(`Credits retired successfully! Certificate ID: ${result.certificateId}`);
    } catch (error) {
      console.error('Retirement error:', error);
      alert('Retirement failed: ' + (error.response?.data?.error || error.message));
    }
  };

  const updateBalances = async () => {
    try {
      const usdc = await web3Service.getUSDCBalance();
      const bcc = await web3Service.getBCCBalance();
      setUsdcBalance(usdc);
      setBccBalance(bcc);
      console.log('Updated balances:', { usdc, bcc });
    } catch (error) {
      console.error('Error updating balances:', error);
    }
  };

  const connectWallet = async () => {
    const result = await web3Service.connectWallet();
    if (result.success) {
      setWalletConnected(true);
      setWalletAddress(result.account);
      
      // Update balances after connecting
      await updateBalances();
      
      // Save wallet address to database
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        const response = await fetch('http://localhost:5000/api/auth/connect-wallet', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({
            userId: user.id,
            walletAddress: result.account
          })
        });
        
        if (response.ok) {
          user.walletAddress = result.account;
          localStorage.setItem('user', JSON.stringify(user));
        }
      } catch (error) {
        console.error('Failed to save wallet address:', error);
      }
    } else {
      alert('Wallet connection failed: ' + result.error);
    }
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #fefce8 0%, #fef3c7 100%)',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}>
        <div style={{
          background: 'white',
          padding: '48px',
          borderRadius: '20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            border: '4px solid #f1f5f9',
            borderTop: '4px solid #d97706',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 24px'
          }}></div>
          <p style={{ 
            color: '#64748b', 
            fontSize: '16px',
            fontWeight: '500',
            margin: 0
          }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fefce8 0%, #fef3c7 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '24px'
      }}>
        {/* Header */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '32px',
          marginBottom: '32px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          border: '1px solid rgba(255,255,255,0.8)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '24px'
          }}>
            <div>
              <h1 style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#0f172a',
                margin: '0 0 8px 0',
                letterSpacing: '-0.025em'
              }}>Credits Dashboard</h1>
              <p style={{
                color: '#64748b',
                margin: '0',
                fontSize: '16px',
                fontWeight: '400'
              }}>Manage your carbon credits portfolio and marketplace activities</p>
            </div>
            
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              {!walletConnected ? (
                <button 
                  onClick={connectWallet}
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                    color: 'white',
                    padding: '12px 24px',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  Connect Wallet
                </button>
              ) : (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: '#f8fafc',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    background: '#10b981',
                    borderRadius: '50%'
                  }}></div>
                  <span style={{ 
                    fontSize: '14px', 
                    fontWeight: '600', 
                    color: '#374151' 
                  }}>
                    {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                  </span>
                </div>
              )}
              
              {wallet && (
                <div style={{
                  background: '#f8fafc',
                  padding: '20px',
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  minWidth: '200px'
                }}>
                  <div style={{
                    fontSize: '12px',
                    color: '#64748b',
                    fontWeight: '600',
                    marginBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Your Balance</div>
                  <div style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    color: '#0f172a',
                    marginBottom: '4px'
                  }}>{parseFloat(usdcBalance).toFixed(2)} USDC</div>
                  <div style={{
                    fontSize: '14px',
                    color: '#64748b'
                  }}>Available Balance</div>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#059669',
                    marginTop: '8px'
                  }}>{bccBalance} BCC</div>
                </div>
              )}
            </div>
          </div>
          
          {/* Tab Navigation */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { id: 'marketplace', label: 'Marketplace' },
              { id: 'portfolio', label: 'My Credits' },
              { id: 'transactions', label: 'History' },
              { id: 'transfer', label: 'Transfer' },
              { id: 'retire', label: 'Retire' },
              { id: 'analytics', label: 'Analytics' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '12px 20px',
                  border: 'none',
                  borderRadius: '12px',
                  background: activeTab === tab.id ? '#d97706' : '#f8fafc',
                  color: activeTab === tab.id ? 'white' : '#64748b',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'marketplace' && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#0f172a', marginBottom: '24px' }}>Marketplace Listings</h2>
            {listings.length === 0 ? (
              <div style={{
                background: 'white',
                borderRadius: '20px',
                padding: '80px 40px',
                textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
              }}>
                <h3>No Credits Available</h3>
                <p>Check back later for new credits listings</p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
                gap: '24px'
              }}>
                {listings.map((listing) => (
                  <div key={listing._id} style={{
                    background: 'white',
                    borderRadius: '20px',
                    padding: '28px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                  }}>
                    <h3>{listing.project?.name || 'Credits'}</h3>
                    <p>{listing.project?.description || 'Verified credits from restoration project'}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                      <div style={{ background: '#f0fdf4', padding: '16px', borderRadius: '12px' }}>
                        <div>Available: {listing.creditsAvailable} CCI</div>
                      </div>
                      <div style={{ background: '#fffbeb', padding: '16px', borderRadius: '12px' }}>
                        <div>Price: ${listing.pricePerCredit}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handlePurchase(listing._id, listing.creditsAvailable, Number((listing.creditsAvailable * listing.pricePerCredit).toFixed(6)))}
                      disabled={purchasing[listing._id]}
                      style={{
                        width: '100%',
                        background: purchasing[listing._id] ? '#9ca3af' : '#d97706',
                        color: 'white',
                        border: 'none',
                        padding: '14px 20px',
                        borderRadius: '12px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: purchasing[listing._id] ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {purchasing[listing._id] ? 'Processing...' : 'Purchase All Credits'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#0f172a', marginBottom: '24px' }}>My Credits Portfolio</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
              {portfolio.map((item) => (
                <div key={item._id} style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '24px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>{item.project?.name}</h3>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Total Credits:</span>
                      <span style={{ fontWeight: '600' }}>{item.totalCredits}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Available:</span>
                      <span style={{ fontWeight: '600', color: '#059669' }}>{item.availableCredits}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Retired:</span>
                      <span style={{ fontWeight: '600', color: '#dc2626' }}>{item.retiredCredits}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Avg Price:</span>
                      <span style={{ fontWeight: '600' }}>${item.averagePurchasePrice?.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Investment:</span>
                      <span style={{ fontWeight: '600' }}>${item.totalInvestment?.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#0f172a', marginBottom: '24px' }}>Transaction History</h2>
            <div style={{ background: 'white', borderRadius: '20px', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              {transactions.map((tx) => (
                <div key={tx._id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 0',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', marginBottom: '4px' }}>{tx.project?.name}</div>
                    <div style={{ fontSize: '14px', color: '#64748b' }}>
                      {tx.type} • {new Date(tx.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '600' }}>{tx.amount} CCI</div>
                    {tx.totalPrice && <div style={{ fontSize: '14px', color: '#64748b' }}>${tx.totalPrice}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'transfer' && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#0f172a', marginBottom: '24px' }}>Transfer Credits</h2>
            <div style={{ background: 'white', borderRadius: '20px', padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', maxWidth: '500px' }}>
              <form onSubmit={handleTransfer}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Select Project</label>
                  <select
                    value={transferForm.projectId}
                    onChange={(e) => setTransferForm({...transferForm, projectId: e.target.value})}
                    required
                    style={{ width: '100%', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  >
                    <option value="">Choose project</option>
                    {portfolio.filter(item => item.availableCredits > 0).map(item => {
                      console.log('Transfer dropdown item:', item);
                      return (
                        <option key={item._id} value={item.project._id}>
                          {item.project?.name || 'Unknown Project'} ({item.availableCredits} available)
                        </option>
                      );
                    })}
                    {portfolio.length === 0 && <option disabled>No credits available</option>}
                    {portfolio.length > 0 && portfolio.filter(item => item.availableCredits > 0).length === 0 && <option disabled>No available credits to transfer</option>}
                  </select>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Amount</label>
                  <input
                    type="number"
                    value={transferForm.amount}
                    onChange={(e) => setTransferForm({...transferForm, amount: e.target.value})}
                    required
                    style={{ width: '100%', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Recipient Wallet Address</label>
                  <input
                    type="text"
                    value={transferForm.walletAddress}
                    onChange={(e) => setTransferForm({...transferForm, walletAddress: e.target.value})}
                    required
                    style={{ width: '100%', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    background: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    padding: '14px',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Transfer Credits
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'retire' && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#0f172a', marginBottom: '24px' }}>Retire Credits</h2>
            <div style={{ background: 'white', borderRadius: '20px', padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', maxWidth: '500px' }}>
              <form onSubmit={handleRetire}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Select Project</label>
                  <select
                    value={retireForm.projectId}
                    onChange={(e) => setRetireForm({...retireForm, projectId: e.target.value})}
                    required
                    style={{ width: '100%', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  >
                    <option value="">Choose project</option>
                    {portfolio.filter(item => item.availableCredits > 0).map(item => {
                      console.log('Retire dropdown item:', item);
                      return (
                        <option key={item._id} value={item.project._id}>
                          {item.project?.name || 'Unknown Project'} ({item.availableCredits} available)
                        </option>
                      );
                    })}
                    {portfolio.length === 0 && <option disabled>No credits available</option>}
                    {portfolio.length > 0 && portfolio.filter(item => item.availableCredits > 0).length === 0 && <option disabled>No available credits to retire</option>}
                  </select>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Amount</label>
                  <input
                    type="number"
                    value={retireForm.amount}
                    onChange={(e) => setRetireForm({...retireForm, amount: e.target.value})}
                    required
                    style={{ width: '100%', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Retirement Reason</label>
                  <textarea
                    value={retireForm.reason}
                    onChange={(e) => setRetireForm({...retireForm, reason: e.target.value})}
                    required
                    rows="3"
                    style={{ width: '100%', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px', resize: 'vertical' }}
                    placeholder="e.g., Corporate carbon offsetting for 2024"
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    background: '#059669',
                    color: 'white',
                    border: 'none',
                    padding: '14px',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Retire Credits
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#0f172a', marginBottom: '24px' }}>Portfolio Analytics</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
              <div style={{ background: 'white', padding: '24px', borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Total Credits</h3>
                <div style={{ fontSize: '32px', fontWeight: '700', color: '#059669' }}>{analytics.totalCredits || 0}</div>
              </div>
              <div style={{ background: 'white', padding: '24px', borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Total Investment</h3>
                <div style={{ fontSize: '32px', fontWeight: '700', color: '#d97706' }}>${(analytics.totalInvestment || 0).toFixed(2)}</div>
              </div>
              <div style={{ background: 'white', padding: '24px', borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>CO2 Offset</h3>
                <div style={{ fontSize: '32px', fontWeight: '700', color: '#10b981' }}>{analytics.co2Offset || 0} tons</div>
              </div>
              <div style={{ background: 'white', padding: '24px', borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Trees Equivalent</h3>
                <div style={{ fontSize: '32px', fontWeight: '700', color: '#22c55e' }}>{analytics.treesEquivalent || 0}</div>
              </div>
            </div>
            
            <div style={{ background: 'white', padding: '32px', borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Environmental Impact</h3>
              <div style={{ display: 'grid', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Carbon Footprint Reduced:</span>
                  <span style={{ fontWeight: '600', color: '#059669' }}>{analytics.co2Offset || 0} tons CO2</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Forest Area Supported:</span>
                  <span style={{ fontWeight: '600', color: '#059669' }}>{((analytics.totalCredits || 0) * 0.1).toFixed(1)} hectares</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Projects Supported:</span>
                  <span style={{ fontWeight: '600', color: '#059669' }}>{analytics.projectCount || 0}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BuyerDashboard;