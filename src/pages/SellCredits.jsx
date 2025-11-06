import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { listCreditsForSale, getAvailableCredits } from '../services/api';
import web3Service from '../services/web3';

function SellCredits() {
  const location = useLocation();
  const navigate = useNavigate();
  const project = location.state?.project;
  
  const [sellData, setSellData] = useState({
    creditsToSell: '',
    pricePerCredit: '',
    totalValue: 0
  });
  const [loading, setLoading] = useState(false);
  const [availableCredits, setAvailableCredits] = useState({
    availableToList: 0,
    alreadyListed: 0,
    totalSold: 0
  });

  useEffect(() => {
    if (!project) {
      navigate('/dashboard');
      return;
    }
    
    const fetchAvailableCredits = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        const data = await getAvailableCredits(project._id, user.id);
        setAvailableCredits({
          availableToList: data.availableCredits,
          alreadyListed: data.alreadyListed,
          totalSold: data.totalSold
        });
      } catch (error) {
        console.error('Error fetching available credits:', error);
      }
    };
    
    fetchAvailableCredits();
    
    const total = parseFloat(sellData.creditsToSell || 0) * parseFloat(sellData.pricePerCredit || 0);
    setSellData(prev => ({ ...prev, totalValue: total }));
  }, [sellData.creditsToSell, sellData.pricePerCredit, project, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Check if seller has carbon credits first
      const bccBalance = await web3Service.getBCCBalance();
      if (parseInt(bccBalance) < parseInt(sellData.creditsToSell)) {
        throw new Error(`Insufficient carbon credits. You have ${bccBalance} BCC but trying to sell ${sellData.creditsToSell} BCC. Please mint credits first.`);
      }
      
      // First create blockchain listing
      const contractResult = await web3Service.listCreditsOnContract(
        parseInt(sellData.creditsToSell),
        0, // POL price
        parseFloat(sellData.pricePerCredit) // USDC price (will be converted in web3Service)
      );
      
      // Only create database listing if blockchain succeeds
      await listCreditsForSale({
        projectId: project._id,
        creditAmount: parseInt(sellData.creditsToSell),
        pricePerCredit: parseFloat(sellData.pricePerCredit),
        userId: JSON.parse(localStorage.getItem('user')).id,
        description: `${sellData.creditsToSell} verified carbon credits from ${project.name}`,
        contractListingId: contractResult.contractListingId
      });
      
      alert(`Credits listed successfully! Blockchain TX: ${contractResult.txHash}`);
      
      navigate('/dashboard');
    } catch (error) {
      alert('Failed to list credits: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!project) {
    return null;
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '24px'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '40px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          border: '1px solid rgba(255,255,255,0.8)'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '40px'
          }}>
            <h1 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#0f172a',
              margin: '0 0 12px 0',
              letterSpacing: '-0.025em'
            }}>Sell Carbon Credits</h1>
            <p style={{
              color: '#64748b',
              fontSize: '16px',
              margin: '0'
            }}>List your verified carbon credits on the marketplace</p>
          </div>

          {/* Project Info */}
          <div style={{
            background: '#f0f9ff',
            padding: '24px',
            borderRadius: '16px',
            border: '1px solid #0ea5e9',
            marginBottom: '32px'
          }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#0c4a6e',
              margin: '0 0 16px 0'
            }}>{project.name}</h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '16px'
            }}>
              <div>
                <div style={{
                  fontSize: '12px',
                  color: '#0369a1',
                  fontWeight: '600',
                  marginBottom: '4px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Total Credits</div>
                <div style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#0c4a6e'
                }}>{project.creditsIssued}</div>
              </div>
              <div>
                <div style={{
                  fontSize: '12px',
                  color: '#0369a1',
                  fontWeight: '600',
                  marginBottom: '4px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Project Area</div>
                <div style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#0c4a6e'
                }}>{project.area} ha</div>
              </div>
              <div>
                <div style={{
                  fontSize: '12px',
                  color: '#0369a1',
                  fontWeight: '600',
                  marginBottom: '4px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Status</div>
                <div style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#059669',
                  textTransform: 'capitalize'
                }}>{project.status}</div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '24px',
              marginBottom: '32px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '8px'
                }}>
                  Credits to Sell *
                </label>
                <input
                  type="number"
                  value={sellData.creditsToSell}
                  onChange={(e) => setSellData({...sellData, creditsToSell: e.target.value})}
                  max={availableCredits.availableToList}
                  min="1"
                  placeholder="0"
                  required
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.2s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3b82f6';
                    e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <small style={{
                  color: '#6b7280',
                  fontSize: '12px',
                  marginTop: '4px',
                  display: 'block'
                }}>
                  Available to list: {availableCredits.availableToList} credits
                  {availableCredits.alreadyListed > 0 && ` (${availableCredits.alreadyListed} already listed)`}
                  {availableCredits.totalSold > 0 && ` (${availableCredits.totalSold} sold)`}
                </small>
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '8px'
                }}>
                  Price per Credit (USDC) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={sellData.pricePerCredit}
                  onChange={(e) => setSellData({...sellData, pricePerCredit: e.target.value})}
                  min="0.01"
                  placeholder="0.00"
                  required
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.2s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3b82f6';
                    e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <small style={{
                  color: '#6b7280',
                  fontSize: '12px',
                  marginTop: '4px',
                  display: 'block'
                }}>
                  Market range: $4.00 - $8.00 USDC per credit
                </small>
              </div>
            </div>

            {sellData.totalValue > 0 && (
              <div style={{
                background: '#f0fdf4',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid #22c55e',
                marginBottom: '32px'
              }}>
                <h4 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#166534',
                  margin: '0 0 12px 0'
                }}>Transaction Summary</h4>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px'
                }}>
                  <div>
                    <div style={{
                      fontSize: '12px',
                      color: '#166534',
                      fontWeight: '600',
                      marginBottom: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>Credits for Sale</div>
                    <div style={{
                      fontSize: '20px',
                      fontWeight: '700',
                      color: '#15803d'
                    }}>{sellData.creditsToSell}</div>
                  </div>
                  <div>
                    <div style={{
                      fontSize: '12px',
                      color: '#166534',
                      fontWeight: '600',
                      marginBottom: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>Price per Credit</div>
                    <div style={{
                      fontSize: '20px',
                      fontWeight: '700',
                      color: '#15803d'
                    }}>${sellData.pricePerCredit}</div>
                  </div>
                  <div>
                    <div style={{
                      fontSize: '12px',
                      color: '#166534',
                      fontWeight: '600',
                      marginBottom: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>Total Value</div>
                    <div style={{
                      fontSize: '24px',
                      fontWeight: '700',
                      color: '#15803d'
                    }}>${sellData.totalValue.toFixed(2)}</div>
                  </div>
                </div>
              </div>
            )}

            <div style={{
              background: '#fffbeb',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid #fbbf24',
              marginBottom: '32px'
            }}>
              <h4 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#92400e',
                margin: '0 0 12px 0'
              }}>Important Information</h4>
              <ul style={{
                margin: '0',
                paddingLeft: '20px',
                color: '#92400e',
                fontSize: '14px',
                lineHeight: '1.6'
              }}>
                <li>Credits will be locked in the marketplace contract until sold</li>
                <li>You will receive USDC payments directly to your wallet</li>
                <li>Transactions are processed automatically via smart contracts</li>
                <li>All sales are final and cannot be reversed</li>
              </ul>
            </div>

            <div style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'flex-end'
            }}>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                style={{
                  background: '#f3f4f6',
                  color: '#374151',
                  border: 'none',
                  padding: '14px 24px',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#e5e7eb';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#f3f4f6';
                }}
              >
                Cancel
              </button>
              
              <button
                type="submit"
                disabled={loading || !sellData.creditsToSell || !sellData.pricePerCredit}
                style={{
                  background: loading ? '#9ca3af' : 'linear-gradient(135d, #3b82f6, #1d4ed8)',
                  color: 'white',
                  border: 'none',
                  padding: '14px 32px',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  boxShadow: loading ? 'none' : '0 4px 12px rgba(59,130,246,0.3)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 8px 20px rgba(59,130,246,0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(59,130,246,0.3)';
                  }
                }}
              >
                {loading ? 'Listing Credits...' : 'List Credits for Sale'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SellCredits;