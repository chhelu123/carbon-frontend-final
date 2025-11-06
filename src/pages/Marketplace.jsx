import React, { useState, useEffect } from 'react';
import { getMarketplaceListings, purchaseCredits } from '../services/api';
import web3Service from '../services/web3';

function Marketplace() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState({});
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('price');
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [usdcBalance, setUsdcBalance] = useState('0');
  const [bccBalance, setBccBalance] = useState('0');

  useEffect(() => {
    fetchListings();
    checkWalletConnection();
  }, []);

  useEffect(() => {
    // Check if user has wallet address in localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.walletAddress) {
      setWalletConnected(true);
      setWalletAddress(user.walletAddress);
      updateBalances();
    }
  }, []);

  const checkWalletConnection = async () => {
    if (web3Service.isConnected()) {
      setWalletConnected(true);
      setWalletAddress(web3Service.getAccount());
      await updateBalances();
    }
  };

  const disconnectWallet = async () => {
    try {
      setWalletConnected(false);
      setWalletAddress('');
      setUsdcBalance('0');
      setBccBalance('0');
      
      // Update localStorage
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const updatedUser = { ...user, walletAddress: null };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update backend
      await fetch('http://localhost:5000/api/auth/update-wallet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          walletAddress: null,
          userId: user.id
        })
      });
    } catch (error) {
      console.error('Error disconnecting wallet:', error);
    }
  };

  const connectWallet = async () => {
    try {
      const result = await web3Service.connectWallet();
      if (result.success) {
        setWalletConnected(true);
        setWalletAddress(result.account);
        await updateBalances();
        
        // Save wallet address to backend and localStorage
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) {
          try {
            await fetch('http://localhost:5000/api/auth/update-wallet', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
              },
              body: JSON.stringify({
                walletAddress: result.account,
                userId: user.id
              })
            });
            
            // Update user in localStorage
            const updatedUser = { ...user, walletAddress: result.account };
            localStorage.setItem('user', JSON.stringify(updatedUser));
          } catch (error) {
            console.error('Error saving wallet address:', error);
          }
        }
      } else {
        alert('Failed to connect wallet: ' + result.error);
      }
    } catch (error) {
      alert('Error connecting wallet: ' + error.message);
    }
  };

  const updateBalances = async () => {
    try {
      const usdc = await web3Service.getUSDCBalance();
      const bcc = await web3Service.getBCCBalance();
      setUsdcBalance(usdc);
      setBccBalance(bcc);
    } catch (error) {
      console.error('Error updating balances:', error);
    }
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

  const handlePurchase = async (listingId, amount, totalPrice) => {
    if (!walletConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (parseFloat(usdcBalance) < totalPrice) {
      alert(`Insufficient USDC balance. You have ${usdcBalance} USDC but need ${totalPrice} USDC`);
      return;
    }

    setPurchasing(prev => ({ ...prev, [listingId]: true }));
    
    try {
      // First execute blockchain transaction
      const txHash = await web3Service.buyCredits(listingId, amount, totalPrice);
      console.log('Blockchain transaction successful:', txHash);
      
      // Only update database after successful blockchain transaction
      await purchaseCredits({
        listingId,
        creditsToBuy: amount,
        buyerId: JSON.parse(localStorage.getItem('user')).id
      });
      
      // Remove the listing from UI if fully purchased
      setListings(prev => prev.filter(l => l._id !== listingId || l.creditsAvailable > amount));
      
      // Refresh listings and balances
      await fetchListings();
      await updateBalances();
      alert(`Credits purchased successfully! Transaction: ${txHash}`);
    } catch (error) {
      console.error('Purchase error:', error);
      // Refresh listings on error to show current state
      await fetchListings();
      alert('Purchase failed: ' + error.message);
    } finally {
      setPurchasing(prev => ({ ...prev, [listingId]: false }));
    }
  };

  const filteredListings = listings.filter(listing => {
    if (filter === 'all') return true;
    if (filter === 'low') return listing.pricePerCredit <= 5;
    if (filter === 'high') return listing.pricePerCredit > 5;
    return true;
  });

  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortBy === 'price') return a.pricePerCredit - b.pricePerCredit;
    if (sortBy === 'amount') return b.creditsAvailable - a.creditsAvailable;
    if (sortBy === 'date') return new Date(b.createdAt) - new Date(a.createdAt);
    return 0;
  });

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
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
            borderTop: '4px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 24px'
          }}></div>
          <p style={{ 
            color: '#64748b', 
            fontSize: '16px',
            fontWeight: '500',
            margin: 0
          }}>Loading marketplace...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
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
              }}>Credits Marketplace</h1>
              <p style={{
                color: '#64748b',
                margin: '0',
                fontSize: '16px',
                fontWeight: '400'
              }}>Trade verified credits from restoration projects worldwide</p>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              minWidth: '300px'
            }}>
              {/* Wallet Connection */}
              <div style={{
                background: walletConnected ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                padding: '16px',
                borderRadius: '12px',
                border: `1px solid ${walletConnected ? '#10b981' : '#ef4444'}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: walletConnected ? '#10b981' : '#ef4444',
                    marginBottom: '4px'
                  }}>
                    {walletConnected ? 'Wallet Connected' : 'Wallet Not Connected'}
                  </div>
                  {walletConnected && (
                    <div style={{
                      fontSize: '12px',
                      color: '#64748b'
                    }}>
                      {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                    </div>
                  )}
                </div>
                {!walletConnected ? (
                  <button
                    onClick={connectWallet}
                    style={{
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Connect
                  </button>
                ) : (
                  <button
                    onClick={disconnectWallet}
                    style={{
                      background: '#64748b',
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Disconnect
                  </button>
                )}
              </div>
              
              {/* Balances */}
              {walletConnected && (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px'
                }}>
                  <div style={{
                    background: 'rgba(59, 130, 246, 0.1)',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #3b82f6',
                    textAlign: 'center'
                  }}>
                    <div style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: '#1e40af'
                    }}>{parseFloat(usdcBalance).toFixed(2)}</div>
                    <div style={{
                      fontSize: '12px',
                      color: '#1e40af',
                      fontWeight: '600'
                    }}>USDC</div>
                  </div>
                  
                  <div style={{
                    background: 'rgba(16, 185, 129, 0.1)',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #10b981',
                    textAlign: 'center'
                  }}>
                    <div style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: '#059669'
                    }}>{bccBalance}</div>
                    <div style={{
                      fontSize: '12px',
                      color: '#059669',
                      fontWeight: '600'
                    }}>BCC</div>
                  </div>
                </div>
              )}
              
              {/* Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px'
              }}>
              <div style={{
                background: '#f0fdf4',
                padding: '16px',
                borderRadius: '12px',
                border: '1px solid #bbf7d0',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#15803d'
                }}>{listings.length}</div>
                <div style={{
                  fontSize: '12px',
                  color: '#166534',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Active Listings</div>
              </div>
              
              <div style={{
                background: '#fffbeb',
                padding: '16px',
                borderRadius: '12px',
                border: '1px solid #fbbf24',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#d97706'
                }}>{listings.reduce((sum, l) => sum + l.creditsAvailable, 0).toLocaleString()}</div>
                <div style={{
                  fontSize: '12px',
                  color: '#92400e',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Credits Available</div>
              </div>
              
              <div style={{
                background: '#f0f9ff',
                padding: '16px',
                borderRadius: '12px',
                border: '1px solid #0ea5e9',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#0c4a6e'
                }}>${listings.length > 0 ? (listings.reduce((sum, l) => sum + l.pricePerCredit, 0) / listings.length).toFixed(2) : '0.00'}</div>
                <div style={{
                  fontSize: '12px',
                  color: '#0369a1',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Avg Price</div>
              </div>
            </div>
          </div>
        </div>

          {/* Filters */}
          <div style={{
            display: 'flex',
            gap: '16px',
            alignItems: 'center',
            flexWrap: 'wrap'
          }}>
            <div style={{
              display: 'flex',
              gap: '8px',
              alignItems: 'center'
            }}>
              <span style={{
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151'
              }}>Filter:</span>
              {['all', 'low', 'high'].map(filterType => (
                <button
                  key={filterType}
                  onClick={() => setFilter(filterType)}
                  style={{
                    padding: '8px 16px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    background: filter === filterType ? '#3b82f6' : 'white',
                    color: filter === filterType ? 'white' : '#64748b',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {filterType === 'all' ? 'All Prices' : 
                   filterType === 'low' ? '≤ $5.00' : '> $5.00'}
                </button>
              ))}
            </div>
            
            <div style={{
              display: 'flex',
              gap: '8px',
              alignItems: 'center'
            }}>
              <span style={{
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151'
              }}>Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '8px 12px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  background: 'white',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                <option value="price">Price (Low to High)</option>
                <option value="amount">Amount (High to Low)</option>
                <option value="date">Date (Newest First)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Listings Grid */}
        {sortedListings.length === 0 ? (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '80px 40px',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            border: '1px solid rgba(255,255,255,0.8)'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: '#f1f5f9',
              borderRadius: '50%',
              margin: '0 auto 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M9 1v6m6-6v6"/>
              </svg>
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#0f172a',
              margin: '0 0 12px 0'
            }}>No Credits Available</h3>
            <p style={{
              color: '#64748b',
              fontSize: '16px',
              margin: '0'
            }}>No carbon credits match your current filter criteria</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
            gap: '24px'
          }}>
            {sortedListings.map((listing) => (
              <div key={listing._id} style={{
                background: 'white',
                borderRadius: '20px',
                padding: '28px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                border: '1px solid rgba(255,255,255,0.8)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '20px'
                }}>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#0f172a',
                    margin: '0',
                    flex: 1,
                    paddingRight: '16px'
                  }}>{listing.project?.name || 'Verified Credits'}</h3>
                  <span style={{
                    background: '#ecfdf5',
                    color: '#059669',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600',
                    whiteSpace: 'nowrap'
                  }}>
                    Available
                  </span>
                </div>
                
                <p style={{
                  color: '#64748b',
                  fontSize: '14px',
                  lineHeight: '1.6',
                  margin: '0 0 24px 0'
                }}>{listing.project?.description || 'High-quality credits from verified restoration project'}</p>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                  marginBottom: '24px'
                }}>
                  <div style={{
                    background: '#f0fdf4',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid #bbf7d0'
                  }}>
                    <div style={{
                      fontSize: '12px',
                      color: '#166534',
                      fontWeight: '600',
                      marginBottom: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>Available</div>
                    <div style={{
                      fontSize: '20px',
                      fontWeight: '700',
                      color: '#15803d'
                    }}>{listing.creditsAvailable.toLocaleString()}</div>
                    <div style={{
                      fontSize: '12px',
                      color: '#166534'
                    }}>CCI tokens</div>
                  </div>
                  
                  <div style={{
                    background: '#fffbeb',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid #fbbf24'
                  }}>
                    <div style={{
                      fontSize: '12px',
                      color: '#92400e',
                      fontWeight: '600',
                      marginBottom: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>Price</div>
                    <div style={{
                      fontSize: '20px',
                      fontWeight: '700',
                      color: '#d97706'
                    }}>${listing.pricePerCredit}</div>
                    <div style={{
                      fontSize: '12px',
                      color: '#92400e'
                    }}>per credit</div>
                  </div>
                </div>
                
                <div style={{
                  background: '#f8fafc',
                  padding: '16px',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  marginBottom: '20px'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px'
                  }}>
                    <span style={{
                      fontSize: '14px',
                      color: '#374151',
                      fontWeight: '500'
                    }}>Total Value:</span>
                    <span style={{
                      fontSize: '18px',
                      fontWeight: '700',
                      color: '#0f172a'
                    }}>${(listing.creditsAvailable * listing.pricePerCredit).toFixed(2)}</span>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280'
                  }}>Seller: {listing.seller?.name || 'Verified Developer'}</div>
                </div>
                
                {!walletConnected ? (
                  <button
                    onClick={connectWallet}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                      color: 'white',
                      border: 'none',
                      padding: '14px 20px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(239,68,68,0.3)'
                    }}
                  >
                    Connect Wallet to Buy
                  </button>
                ) : parseFloat(usdcBalance) < (listing.creditsAvailable * listing.pricePerCredit) ? (
                  <button
                    disabled
                    style={{
                      width: '100%',
                      background: '#9ca3af',
                      color: 'white',
                      border: 'none',
                      padding: '14px 20px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'not-allowed'
                    }}
                  >
                    Insufficient USDC Balance
                  </button>
                ) : (
                  <button
                    onClick={() => handlePurchase(listing._id, listing.creditsAvailable, listing.creditsAvailable * listing.pricePerCredit)}
                    disabled={purchasing[listing._id]}
                    style={{
                      width: '100%',
                      background: purchasing[listing._id] ? '#9ca3af' : 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                      color: 'white',
                      border: 'none',
                      padding: '14px 20px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: purchasing[listing._id] ? 'not-allowed' : 'pointer',
                      boxShadow: purchasing[listing._id] ? 'none' : '0 4px 12px rgba(59,130,246,0.3)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (!purchasing[listing._id]) {
                        e.target.style.transform = 'translateY(-1px)';
                        e.target.style.boxShadow = '0 8px 20px rgba(59,130,246,0.4)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!purchasing[listing._id]) {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 4px 12px rgba(59,130,246,0.3)';
                      }
                    }}
                  >
                    {purchasing[listing._id] ? 'Processing Purchase...' : 'Purchase All Credits'}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Marketplace;