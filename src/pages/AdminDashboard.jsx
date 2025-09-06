import React, { useState, useEffect } from 'react';
import { getPendingVerifications, verifyProject, getVerificationHistory } from '../services/api';

function AdminDashboard() {
  const [pendingProjects, setPendingProjects] = useState([]);
  const [historyProjects, setHistoryProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState({});
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('pending');
  const [confirmAction, setConfirmAction] = useState(null);
  const [sellerWallet, setSellerWallet] = useState('');

  useEffect(() => {
    fetchPendingProjects();
    fetchHistoryProjects();
  }, []);

  const fetchPendingProjects = async () => {
    try {
      console.log('Fetching pending projects...');
      const data = await getPendingVerifications();
      console.log('Pending projects data:', data);
      setPendingProjects(data);
    } catch (error) {
      console.error('Error fetching pending projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchHistoryProjects = async () => {
    try {
      console.log('Fetching history projects...');
      const data = await getVerificationHistory();
      console.log('History projects data:', data);
      setHistoryProjects(data);
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  const handleVerification = async (projectId, approve, credits = 0) => {
    if (approve && !sellerWallet) {
      alert('Please enter seller wallet address for token minting');
      return;
    }
    
    setVerifying(prev => ({ ...prev, [projectId]: true }));
    
    try {
      await verifyProject(projectId, {
        approve,
        carbonCredits: credits,
        verifierId: JSON.parse(localStorage.getItem('user'))._id,
        sellerWalletAddress: approve ? sellerWallet : undefined
      });
      
      await fetchPendingProjects();
      await fetchHistoryProjects();
      alert(`Project ${approve ? 'approved and tokens minted' : 'rejected'} successfully`);
    } catch (error) {
      alert('Verification failed: ' + error.message);
    } finally {
      setVerifying(prev => ({ ...prev, [projectId]: false }));
      setConfirmAction(null);
      setSellerWallet('');
    }
  };

  const showConfirmation = (projectId, approve, credits = 0) => {
    setConfirmAction({ projectId, approve, credits });
  };

  const calculateCredits = (area) => {
    return Math.floor(area * 40);
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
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
            borderTop: '4px solid #dc2626',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 24px'
          }}></div>
          <p style={{ 
            color: '#64748b', 
            fontSize: '16px',
            fontWeight: '500',
            margin: 0
          }}>Loading verification queue...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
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
            marginBottom: '24px'
          }}>
            <h1 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#0f172a',
              margin: '0 0 8px 0',
              letterSpacing: '-0.025em'
            }}>NCCR Admin Dashboard</h1>
            <p style={{
              color: '#64748b',
              margin: '0',
              fontSize: '16px',
              fontWeight: '400'
            }}>Review and verify credits projects for approval</p>
          </div>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
            <button
              onClick={() => setActiveTab('pending')}
              style={{
                background: activeTab === 'pending' ? '#059669' : '#f3f4f6',
                color: activeTab === 'pending' ? 'white' : '#64748b',
                border: 'none', padding: '12px 24px', borderRadius: '12px',
                fontSize: '14px', fontWeight: '600', cursor: 'pointer'
              }}
            >
              Pending Reviews ({pendingProjects.length})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              style={{
                background: activeTab === 'history' ? '#059669' : '#f3f4f6',
                color: activeTab === 'history' ? 'white' : '#64748b',
                border: 'none', padding: '12px 24px', borderRadius: '12px',
                fontSize: '14px', fontWeight: '600', cursor: 'pointer'
              }}
            >
              Verification History ({historyProjects.length})
            </button>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
              padding: '20px',
              borderRadius: '16px',
              border: '1px solid #f59e0b'
            }}>
              <div style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#92400e',
                marginBottom: '4px'
              }}>{activeTab === 'pending' ? pendingProjects.length : historyProjects.length}</div>
              <div style={{
                fontSize: '14px',
                color: '#92400e',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>{activeTab === 'pending' ? 'Pending Reviews' : 'Total Reviewed'}</div>
            </div>
            
            <div style={{
              background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)',
              padding: '20px',
              borderRadius: '16px',
              border: '1px solid #22c55e'
            }}>
              <div style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#166534',
                marginBottom: '4px'
              }}>{activeTab === 'pending' ? 
                pendingProjects.reduce((sum, p) => sum + calculateCredits(p.area), 0).toLocaleString() :
                historyProjects.filter(p => p.status === 'approved').reduce((sum, p) => sum + (p.creditsIssued || 0), 0).toLocaleString()
              }</div>
              <div style={{
                fontSize: '14px',
                color: '#166534',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>{activeTab === 'pending' ? 'Potential Credits' : 'Credits Issued'}</div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
              padding: '20px',
              borderRadius: '16px',
              border: '1px solid #3b82f6'
            }}>
              <div style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#1e40af',
                marginBottom: '4px'
              }}>{activeTab === 'pending' ? 
                pendingProjects.reduce((sum, p) => sum + p.area, 0).toLocaleString() :
                historyProjects.reduce((sum, p) => sum + p.area, 0).toLocaleString()
              }</div>
              <div style={{
                fontSize: '14px',
                color: '#1e40af',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>Total Hectares</div>
            </div>
          </div>
        </div>

        {/* Projects List */}
        {(activeTab === 'pending' ? pendingProjects : historyProjects).length === 0 ? (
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
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#0f172a',
              margin: '0 0 12px 0'
            }}>All Projects Reviewed</h3>
            <p style={{
              color: '#64748b',
              fontSize: '16px',
              margin: '0'
            }}>No projects are currently pending verification</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gap: '24px'
          }}>
            {(activeTab === 'pending' ? pendingProjects : historyProjects).map((project) => (
              <div key={project._id} style={{
                background: 'white',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                border: '1px solid rgba(255,255,255,0.8)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr',
                  gap: '32px',
                  alignItems: 'start'
                }}>
                  {/* Project Details */}
                  <div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      marginBottom: '20px'
                    }}>
                      <h3 style={{
                        fontSize: '22px',
                        fontWeight: '600',
                        color: '#0f172a',
                        margin: '0'
                      }}>{project.name}</h3>
                      <span style={{
                        background: project.status === 'approved' ? '#10b981' : 
                                   project.status === 'rejected' ? '#ef4444' : '#fbbf24',
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        {project.status === 'approved' ? 'Approved' : 
                         project.status === 'rejected' ? 'Rejected' : 'Pending Review'}
                      </span>
                    </div>
                    
                    <p style={{
                      color: '#64748b',
                      fontSize: '16px',
                      lineHeight: '1.6',
                      margin: '0 0 24px 0'
                    }}>{project.description}</p>
                    
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                      gap: '16px',
                      marginBottom: '24px'
                    }}>
                      <div style={{
                        background: '#f8fafc',
                        padding: '20px',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0'
                      }}>
                        <div style={{
                          fontSize: '12px',
                          color: '#64748b',
                          fontWeight: '600',
                          marginBottom: '8px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em'
                        }}>Project Developer</div>
                        <div style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#0f172a',
                          marginBottom: '4px'
                        }}>{project.developer?.name}</div>
                        <div style={{
                          fontSize: '14px',
                          color: '#64748b'
                        }}>{project.developer?.email}</div>
                      </div>
                      
                      <div style={{
                        background: '#f0f9ff',
                        padding: '20px',
                        borderRadius: '12px',
                        border: '1px solid #0ea5e9'
                      }}>
                        <div style={{
                          fontSize: '12px',
                          color: '#0369a1',
                          fontWeight: '600',
                          marginBottom: '8px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em'
                        }}>Project Area</div>
                        <div style={{
                          fontSize: '20px',
                          fontWeight: '700',
                          color: '#0c4a6e'
                        }}>{project.area}</div>
                        <div style={{
                          fontSize: '14px',
                          color: '#0369a1'
                        }}>hectares</div>
                      </div>
                      
                      <div style={{
                        background: '#f0fdf4',
                        padding: '20px',
                        borderRadius: '12px',
                        border: '1px solid #22c55e'
                      }}>
                        <div style={{
                          fontSize: '12px',
                          color: '#166534',
                          fontWeight: '600',
                          marginBottom: '8px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em'
                        }}>Calculated Credits</div>
                        <div style={{
                          fontSize: '20px',
                          fontWeight: '700',
                          color: '#15803d'
                        }}>{calculateCredits(project.area).toLocaleString()}</div>
                        <div style={{
                          fontSize: '14px',
                          color: '#166534'
                        }}>CCI tokens</div>
                      </div>
                    </div>
                    
                    {project.location && (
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
                        }}>Location</div>
                        <div style={{
                          fontSize: '14px',
                          color: '#92400e',
                          fontWeight: '500'
                        }}>{project.location}</div>
                      </div>
                    )}
                  </div>
                  
                  {/* Verification Panel */}
                  <div style={{
                    background: '#f8fafc',
                    padding: '28px',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0'
                  }}>
                    <h4 style={{
                      fontSize: '18px',
                      fontWeight: '600',
                      color: '#0f172a',
                      margin: '0 0 24px 0'
                    }}>Verification Actions</h4>
                    
                    <div style={{
                      background: 'white',
                      padding: '20px',
                      borderRadius: '12px',
                      marginBottom: '24px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <div style={{
                        fontSize: '14px',
                        color: '#374151',
                        marginBottom: '8px',
                        fontWeight: '500'
                      }}>Credits to Issue:</div>
                      <div style={{
                        fontSize: '28px',
                        fontWeight: '700',
                        color: '#059669',
                        marginBottom: '4px'
                      }}>{calculateCredits(project.area).toLocaleString()}</div>
                      <div style={{
                        fontSize: '12px',
                        color: '#6b7280'
                      }}>Based on {project.area} hectares × 40 credits/hectare</div>
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px'
                    }}>
                      <button
                        onClick={() => setSelectedProject(project)}
                        style={{
                          background: '#3b82f6',
                          color: 'white',
                          border: 'none',
                          padding: '14px 24px',
                          borderRadius: '12px',
                          fontSize: '14px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        View Details
                      </button>
                      
                      {activeTab === 'pending' ? (
                        <>
                          <button
                            onClick={() => showConfirmation(project._id, true, calculateCredits(project.area))}
                            disabled={verifying[project._id]}
                            style={{
                              background: verifying[project._id] ? '#9ca3af' : 'linear-gradient(135deg, #10b981, #059669)',
                              color: 'white',
                              border: 'none',
                              padding: '16px 24px',
                              borderRadius: '12px',
                              fontSize: '14px',
                              fontWeight: '600',
                              cursor: verifying[project._id] ? 'not-allowed' : 'pointer',
                              boxShadow: verifying[project._id] ? 'none' : '0 4px 12px rgba(16,185,129,0.3)',
                              transition: 'all 0.2s ease'
                            }}
                          >
                            {verifying[project._id] ? 'Processing...' : 'Approve & Issue Credits'}
                          </button>
                          
                          <button
                            onClick={() => showConfirmation(project._id, false)}
                            disabled={verifying[project._id]}
                            style={{
                              background: verifying[project._id] ? '#9ca3af' : '#ef4444',
                              color: 'white',
                              border: 'none',
                              padding: '14px 24px',
                              borderRadius: '12px',
                              fontSize: '14px',
                              fontWeight: '500',
                              cursor: verifying[project._id] ? 'not-allowed' : 'pointer',
                              transition: 'all 0.2s ease'
                            }}
                          >
                            {verifying[project._id] ? 'Processing...' : 'Reject Project'}
                          </button>
                        </>
                      ) : (
                        <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', textAlign: 'center' }}>
                          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>Verified by</div>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', marginBottom: '4px' }}>
                            {project.verifiedBy?.name}
                          </div>
                          <div style={{ fontSize: '12px', color: '#64748b' }}>
                            {new Date(project.verificationDate).toLocaleDateString()}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Confirmation Dialog */}
        {confirmAction && (
          <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1001
          }}>
            <div style={{
              background: 'white', borderRadius: '16px', padding: '32px', maxWidth: '500px', width: '90%'
            }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#0f172a', marginBottom: '16px' }}>
                Confirm {confirmAction.approve ? 'Approval' : 'Rejection'}
              </h3>
              <p style={{ color: '#64748b', marginBottom: '24px' }}>
                Are you sure you want to {confirmAction.approve ? 'approve' : 'reject'} this project?
                {confirmAction.approve && ` This will mint ${confirmAction.credits.toLocaleString()} BCC tokens.`}
              </p>
              
              {confirmAction.approve && (
                <div style={{ marginBottom: '24px' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Seller Wallet Address *
                  </label>
                  <input
                    type="text"
                    value={sellerWallet}
                    onChange={(e) => setSellerWallet(e.target.value)}
                    placeholder="0x..."
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontFamily: 'monospace',
                      outline: 'none',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#10b981'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  />
                  <p style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    margin: '8px 0 0 0'
                  }}>
                    Enter the wallet address where BCC tokens will be minted
                  </p>
                </div>
              )}
              
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => {
                    setConfirmAction(null);
                    setSellerWallet('');
                  }}
                  style={{
                    background: '#f3f4f6', color: '#374151', border: 'none',
                    padding: '12px 20px', borderRadius: '8px', cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleVerification(confirmAction.projectId, confirmAction.approve, confirmAction.credits)}
                  disabled={confirmAction.approve && !sellerWallet}
                  style={{
                    background: (confirmAction.approve && !sellerWallet) ? '#9ca3af' : 
                              confirmAction.approve ? '#10b981' : '#ef4444',
                    color: 'white', border: 'none',
                    padding: '12px 20px', borderRadius: '8px', 
                    cursor: (confirmAction.approve && !sellerWallet) ? 'not-allowed' : 'pointer'
                  }}
                >
                  {confirmAction.approve ? 'Approve & Mint Tokens' : 'Reject'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Project Details Modal */}
      {selectedProject && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: 'white', borderRadius: '20px', maxWidth: '800px', width: '100%',
            maxHeight: '90vh', overflow: 'auto', padding: '32px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                {selectedProject.name}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  background: '#f3f4f6', border: 'none', borderRadius: '8px', padding: '8px',
                  cursor: 'pointer', fontSize: '18px'
                }}
              >
                ×
              </button>
            </div>
            
            <div style={{ display: 'grid', gap: '24px' }}>
              {/* Basic Info */}
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>Project Overview</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', marginBottom: '4px' }}>Project Type</div>
                    <div style={{ fontSize: '14px', color: '#0f172a', fontWeight: '500' }}>{selectedProject.projectType || 'N/A'}</div>
                  </div>
                  <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', marginBottom: '4px' }}>Duration</div>
                    <div style={{ fontSize: '14px', color: '#0f172a', fontWeight: '500' }}>{selectedProject.projectDuration || 'N/A'} years</div>
                  </div>
                </div>
                <p style={{ color: '#64748b', lineHeight: '1.6', margin: 0 }}>{selectedProject.description}</p>
              </div>
              
              {/* Location Details */}
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>Location Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                  <div style={{ background: '#f0f9ff', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#0369a1', fontWeight: '600', marginBottom: '4px' }}>State</div>
                    <div style={{ fontSize: '14px', color: '#0c4a6e' }}>{selectedProject.state || 'N/A'}</div>
                  </div>
                  <div style={{ background: '#f0f9ff', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#0369a1', fontWeight: '600', marginBottom: '4px' }}>District</div>
                    <div style={{ fontSize: '14px', color: '#0c4a6e' }}>{selectedProject.district || 'N/A'}</div>
                  </div>
                  <div style={{ background: '#f0f9ff', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#0369a1', fontWeight: '600', marginBottom: '4px' }}>Nearest City</div>
                    <div style={{ fontSize: '14px', color: '#0c4a6e' }}>{selectedProject.nearestCity || 'N/A'}</div>
                  </div>
                  <div style={{ background: '#f0f9ff', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#0369a1', fontWeight: '600', marginBottom: '4px' }}>Coordinates</div>
                    <div style={{ fontSize: '14px', color: '#0c4a6e' }}>{selectedProject.coordinates}</div>
                  </div>
                </div>
              </div>
              
              {/* Environmental Details */}
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>Environmental Specifications</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                  <div style={{ background: '#f0fdf4', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#166534', fontWeight: '600', marginBottom: '4px' }}>Soil Type</div>
                    <div style={{ fontSize: '14px', color: '#15803d' }}>{selectedProject.soilType || 'N/A'}</div>
                  </div>
                  <div style={{ background: '#f0fdf4', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#166534', fontWeight: '600', marginBottom: '4px' }}>Water Source</div>
                    <div style={{ fontSize: '14px', color: '#15803d' }}>{selectedProject.waterSource || 'N/A'}</div>
                  </div>
                  <div style={{ background: '#f0fdf4', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#166534', fontWeight: '600', marginBottom: '4px' }}>Climate Zone</div>
                    <div style={{ fontSize: '14px', color: '#15803d' }}>{selectedProject.climateZone || 'N/A'}</div>
                  </div>
                  <div style={{ background: '#f0fdf4', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#166534', fontWeight: '600', marginBottom: '4px' }}>Restoration Method</div>
                    <div style={{ fontSize: '14px', color: '#15803d' }}>{selectedProject.restorationMethod || 'N/A'}</div>
                  </div>
                </div>
              </div>
              
              {/* Technical Specifications */}
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>Technical Specifications</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ background: '#fffbeb', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#92400e', fontWeight: '600', marginBottom: '4px' }}>Area</div>
                    <div style={{ fontSize: '16px', color: '#92400e', fontWeight: '700' }}>{selectedProject.area} hectares</div>
                  </div>
                  <div style={{ background: '#fffbeb', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#92400e', fontWeight: '600', marginBottom: '4px' }}>Planting Density</div>
                    <div style={{ fontSize: '16px', color: '#92400e', fontWeight: '700' }}>{selectedProject.plantingDensity || 'N/A'}/ha</div>
                  </div>
                  <div style={{ background: '#fffbeb', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: '#92400e', fontWeight: '600', marginBottom: '4px' }}>Budget</div>
                    <div style={{ fontSize: '16px', color: '#92400e', fontWeight: '700' }}>₹{selectedProject.totalBudget?.toLocaleString() || 'N/A'}</div>
                  </div>
                </div>
                <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px' }}>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', marginBottom: '4px' }}>Species</div>
                  <div style={{ fontSize: '14px', color: '#0f172a' }}>{selectedProject.species}</div>
                </div>
              </div>
              
              {/* Timeline */}
              {(selectedProject.startDate || selectedProject.completionDate) && (
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>Project Timeline</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    {selectedProject.startDate && (
                      <div style={{ background: '#ecfdf5', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '12px', color: '#166534', fontWeight: '600', marginBottom: '4px' }}>Start Date</div>
                        <div style={{ fontSize: '14px', color: '#15803d' }}>{new Date(selectedProject.startDate).toLocaleDateString()}</div>
                      </div>
                    )}
                    {selectedProject.completionDate && (
                      <div style={{ background: '#ecfdf5', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '12px', color: '#166534', fontWeight: '600', marginBottom: '4px' }}>Expected Completion</div>
                        <div style={{ fontSize: '14px', color: '#15803d' }}>{new Date(selectedProject.completionDate).toLocaleDateString()}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {/* Milestones */}
              {selectedProject.milestones && selectedProject.milestones.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>Project Milestones</h3>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    {selectedProject.milestones.map((milestone, index) => (
                      <div key={index} style={{
                        background: '#f8fafc', padding: '16px', borderRadius: '12px',
                        border: '1px solid #e2e8f0'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a', margin: 0 }}>
                            {milestone.title}
                          </h4>
                          <span style={{
                            background: milestone.status === 'completed' ? '#10b981' : 
                                      milestone.status === 'in-progress' ? '#f59e0b' : '#6b7280',
                            color: 'white', padding: '4px 8px', borderRadius: '6px',
                            fontSize: '12px', fontWeight: '600'
                          }}>
                            {milestone.status || 'pending'}
                          </span>
                        </div>
                        <p style={{ color: '#64748b', fontSize: '14px', margin: '0 0 8px 0' }}>
                          {milestone.description}
                        </p>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          Target: {new Date(milestone.targetDate).toLocaleDateString()}
                          {milestone.completedDate && (
                            <span> | Completed: {new Date(milestone.completedDate).toLocaleDateString()}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Documents */}
              {selectedProject.documents && selectedProject.documents.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>Project Documents</h3>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    {selectedProject.documents.map((doc, index) => (
                      <div key={index} style={{
                        background: '#f0f9ff', padding: '12px 16px', borderRadius: '8px',
                        border: '1px solid #0ea5e9', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                      }}>
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: '#0c4a6e' }}>
                            {doc.name}
                          </div>
                          <div style={{ fontSize: '12px', color: '#0369a1' }}>
                            Type: {doc.type}
                          </div>
                        </div>
                        <div style={{ fontSize: '12px', color: '#0369a1' }}>
                          {doc.uploadDate && new Date(doc.uploadDate).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Gallery */}
              {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>Project Gallery</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                    {selectedProject.gallery.map((photo, index) => (
                      <div key={index} style={{
                        background: '#f0fdf4', padding: '12px', borderRadius: '8px',
                        border: '1px solid #22c55e', textAlign: 'center'
                      }}>
                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#166534', marginBottom: '4px' }}>
                          {photo.title}
                        </div>
                        <div style={{ fontSize: '12px', color: '#166534' }}>
                          {photo.uploadDate && new Date(photo.uploadDate).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Additional Information */}
              {(selectedProject.monitoringPlan || selectedProject.maintenancePlan || selectedProject.communityInvolvement) && (
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>Implementation Plans</h3>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    {selectedProject.monitoringPlan && (
                      <div style={{ background: '#fef3c7', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '14px', color: '#92400e', fontWeight: '600', marginBottom: '4px' }}>Monitoring Plan</div>
                        <div style={{ fontSize: '13px', color: '#92400e', lineHeight: '1.5' }}>{selectedProject.monitoringPlan}</div>
                      </div>
                    )}
                    {selectedProject.maintenancePlan && (
                      <div style={{ background: '#fef3c7', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '14px', color: '#92400e', fontWeight: '600', marginBottom: '4px' }}>Maintenance Plan</div>
                        <div style={{ fontSize: '13px', color: '#92400e', lineHeight: '1.5' }}>{selectedProject.maintenancePlan}</div>
                      </div>
                    )}
                    {selectedProject.communityInvolvement && (
                      <div style={{ background: '#fef3c7', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '14px', color: '#92400e', fontWeight: '600', marginBottom: '4px' }}>Community Involvement</div>
                        <div style={{ fontSize: '13px', color: '#92400e', lineHeight: '1.5' }}>{selectedProject.communityInvolvement}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {/* Stakeholder Information */}
              {(selectedProject.localPartners || selectedProject.governmentApprovals || selectedProject.fundingSources) && (
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>Stakeholder Information</h3>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    {selectedProject.localPartners && (
                      <div style={{ background: '#e0f2fe', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '14px', color: '#0c4a6e', fontWeight: '600', marginBottom: '4px' }}>Local Partners</div>
                        <div style={{ fontSize: '13px', color: '#0c4a6e', lineHeight: '1.5' }}>{selectedProject.localPartners}</div>
                      </div>
                    )}
                    {selectedProject.governmentApprovals && (
                      <div style={{ background: '#e0f2fe', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '14px', color: '#0c4a6e', fontWeight: '600', marginBottom: '4px' }}>Government Approvals</div>
                        <div style={{ fontSize: '13px', color: '#0c4a6e', lineHeight: '1.5' }}>{selectedProject.governmentApprovals}</div>
                      </div>
                    )}
                    {selectedProject.fundingSources && (
                      <div style={{ background: '#e0f2fe', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '14px', color: '#0c4a6e', fontWeight: '600', marginBottom: '4px' }}>Funding Sources</div>
                        <div style={{ fontSize: '13px', color: '#0c4a6e', lineHeight: '1.5' }}>{selectedProject.fundingSources}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;