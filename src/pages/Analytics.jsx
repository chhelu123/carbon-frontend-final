import React, { useState, useEffect } from 'react';
import { getDeveloperProjects } from '../services/api';

function Analytics() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user || !user.id) {
        throw new Error('User not found');
      }
      const data = await getDeveloperProjects(user.id);
      setProjects(data);
      if (data.length > 0) {
        setSelectedProject(data[0]);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProjectStats = () => {
    return {
      total: projects.length,
      pending: projects.filter(p => p.status === 'pending').length,
      approved: projects.filter(p => p.status === 'approved').length,
      rejected: projects.filter(p => p.status === 'rejected').length,
      totalCredits: projects.reduce((sum, p) => sum + (p.creditsIssued || 0), 0),
      totalArea: projects.reduce((sum, p) => sum + p.area, 0)
    };
  };

  const getMilestones = (project) => {
    if (!project) return [];
    
    const milestones = [
      { 
        id: 1, 
        title: 'Project Submission', 
        date: project.createdAt, 
        status: 'completed',
        description: 'Project submitted for verification'
      },
      { 
        id: 2, 
        title: 'Document Review', 
        date: project.createdAt, 
        status: project.status === 'pending' ? 'in-progress' : 'completed',
        description: 'NCCR reviewing project documents'
      },
      { 
        id: 3, 
        title: 'Site Verification', 
        date: project.verificationDate, 
        status: project.status === 'approved' ? 'completed' : project.status === 'rejected' ? 'failed' : 'pending',
        description: 'On-site verification by NCCR officials'
      },
      { 
        id: 4, 
        title: 'Credit Issuance', 
        date: project.verificationDate, 
        status: project.creditsIssued > 0 ? 'completed' : 'pending',
        description: 'Carbon credits issued to developer wallet'
      }
    ];
    
    return milestones;
  };

  const stats = getProjectStats();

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
            borderTop: '4px solid #059669',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 24px'
          }}></div>
          <p style={{ 
            color: '#64748b', 
            fontSize: '16px',
            fontWeight: '500',
            margin: 0
          }}>Loading analytics...</p>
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
          <h1 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#0f172a',
            margin: '0 0 8px 0',
            letterSpacing: '-0.025em'
          }}>Project Analytics</h1>
          <p style={{
            color: '#64748b',
            margin: '0 0 24px 0',
            fontSize: '16px',
            fontWeight: '400'
          }}>Comprehensive insights into your carbon credit projects</p>

          {/* Stats Overview */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px'
          }}>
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
              }}>{stats.total}</div>
              <div style={{
                fontSize: '14px',
                color: '#1e40af',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>Total Projects</div>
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
              }}>{stats.totalCredits.toLocaleString()}</div>
              <div style={{
                fontSize: '14px',
                color: '#166534',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>Credits Issued</div>
            </div>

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
              }}>{stats.totalArea.toLocaleString()}</div>
              <div style={{
                fontSize: '14px',
                color: '#92400e',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>Hectares Restored</div>
            </div>

            <div style={{
              background: 'linear-gradient(135def, #fecaca, #fca5a5)',
              padding: '20px',
              borderRadius: '16px',
              border: '1px solid #ef4444'
            }}>
              <div style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#dc2626',
                marginBottom: '4px'
              }}>{stats.pending}</div>
              <div style={{
                fontSize: '14px',
                color: '#dc2626',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>Pending Review</div>
            </div>
          </div>
        </div>

        {/* Project Selection */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '32px',
          marginBottom: '32px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          border: '1px solid rgba(255,255,255,0.8)'
        }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: '600',
            color: '#0f172a',
            margin: '0 0 20px 0'
          }}>Select Project for Detailed Analysis</h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '16px'
          }}>
            {projects.map((project) => (
              <div
                key={project._id}
                onClick={() => setSelectedProject(project)}
                style={{
                  padding: '20px',
                  border: selectedProject?._id === project._id ? '2px solid #059669' : '2px solid #e5e7eb',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  background: selectedProject?._id === project._id ? '#f0fdf4' : 'white'
                }}
                onMouseEnter={(e) => {
                  if (selectedProject?._id !== project._id) {
                    e.target.style.borderColor = '#cbd5e1';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedProject?._id !== project._id) {
                    e.target.style.borderColor = '#e5e7eb';
                  }
                }}
              >
                <h4 style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#0f172a',
                  margin: '0 0 8px 0'
                }}>{project.name}</h4>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{
                    fontSize: '14px',
                    color: '#64748b'
                  }}>{project.area} hectares</span>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    background: project.status === 'approved' ? '#dcfce7' : 
                               project.status === 'pending' ? '#fef3c7' : '#fecaca',
                    color: project.status === 'approved' ? '#166534' : 
                           project.status === 'pending' ? '#92400e' : '#dc2626'
                  }}>
                    {project.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Project Analysis */}
        {selectedProject && (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '32px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            border: '1px solid rgba(255,255,255,0.8)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#0f172a',
                margin: '0'
              }}>{selectedProject.name} - Detailed Analysis</h3>
              
              <div style={{
                display: 'flex',
                gap: '8px'
              }}>
                {['overview', 'milestones', 'documents', 'gallery'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      padding: '8px 16px',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      background: activeTab === tab ? '#059669' : 'white',
                      color: activeTab === tab ? 'white' : '#64748b',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textTransform: 'capitalize'
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px'
              }}>
                <div style={{
                  background: '#f8fafc',
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0'
                }}>
                  <h4 style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#0f172a',
                    margin: '0 0 12px 0'
                  }}>Project Details</h4>
                  <div style={{ fontSize: '14px', color: '#64748b', lineHeight: '1.6' }}>
                    <p><strong>Location:</strong> {selectedProject.location}</p>
                    <p><strong>Area:</strong> {selectedProject.area} hectares</p>
                    <p><strong>Type:</strong> {selectedProject.projectType || 'Restoration'}</p>
                    <p><strong>Status:</strong> {selectedProject.status}</p>
                  </div>
                </div>

                <div style={{
                  background: '#f0fdf4',
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid #bbf7d0'
                }}>
                  <h4 style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#166534',
                    margin: '0 0 12px 0'
                  }}>Carbon Credits</h4>
                  <div style={{ fontSize: '14px', color: '#166534', lineHeight: '1.6' }}>
                    <p><strong>Expected:</strong> {selectedProject.expectedCredits || 'TBD'}</p>
                    <p><strong>Issued:</strong> {selectedProject.creditsIssued || 0}</p>
                    <p><strong>Rate:</strong> 40 credits/hectare</p>
                    <p><strong>Progress:</strong> {selectedProject.creditsIssued ? '100%' : '0%'}</p>
                  </div>
                </div>

                <div style={{
                  background: '#fffbeb',
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid #fbbf24'
                }}>
                  <h4 style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#92400e',
                    margin: '0 0 12px 0'
                  }}>Timeline</h4>
                  <div style={{ fontSize: '14px', color: '#92400e', lineHeight: '1.6' }}>
                    <p><strong>Created:</strong> {new Date(selectedProject.createdAt).toLocaleDateString()}</p>
                    <p><strong>Verified:</strong> {selectedProject.verificationDate ? new Date(selectedProject.verificationDate).toLocaleDateString() : 'Pending'}</p>
                    <p><strong>Duration:</strong> {selectedProject.verificationDate ? 
                      Math.ceil((new Date(selectedProject.verificationDate) - new Date(selectedProject.createdAt)) / (1000 * 60 * 60 * 24)) + ' days' : 
                      Math.ceil((new Date() - new Date(selectedProject.createdAt)) / (1000 * 60 * 60 * 24)) + ' days (ongoing)'}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'milestones' && (
              <div style={{
                maxWidth: '800px'
              }}>
                <h4 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#0f172a',
                  margin: '0 0 24px 0'
                }}>Project Milestones</h4>
                
                <div style={{
                  position: 'relative'
                }}>
                  {getMilestones(selectedProject).map((milestone, index) => (
                    <div key={milestone.id} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      marginBottom: index === getMilestones(selectedProject).length - 1 ? '0' : '32px',
                      position: 'relative'
                    }}>
                      {/* Timeline Line */}
                      {index < getMilestones(selectedProject).length - 1 && (
                        <div style={{
                          position: 'absolute',
                          left: '15px',
                          top: '32px',
                          width: '2px',
                          height: '32px',
                          background: '#e5e7eb'
                        }}></div>
                      )}
                      
                      {/* Status Icon */}
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: milestone.status === 'completed' ? '#10b981' : 
                                   milestone.status === 'in-progress' ? '#f59e0b' : 
                                   milestone.status === 'failed' ? '#ef4444' : '#e5e7eb',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '16px',
                        flexShrink: 0
                      }}>
                        {milestone.status === 'completed' && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <path d="M20 6L9 17l-5-5"/>
                          </svg>
                        )}
                        {milestone.status === 'in-progress' && (
                          <div style={{
                            width: '8px',
                            height: '8px',
                            background: 'white',
                            borderRadius: '50%'
                          }}></div>
                        )}
                        {milestone.status === 'failed' && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12"/>
                          </svg>
                        )}
                      </div>
                      
                      {/* Milestone Content */}
                      <div style={{ flex: 1 }}>
                        <h5 style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#0f172a',
                          margin: '0 0 4px 0'
                        }}>{milestone.title}</h5>
                        <p style={{
                          fontSize: '14px',
                          color: '#64748b',
                          margin: '0 0 4px 0'
                        }}>{milestone.description}</p>
                        {milestone.date && (
                          <p style={{
                            fontSize: '12px',
                            color: '#9ca3af',
                            margin: '0'
                          }}>{new Date(milestone.date).toLocaleDateString()}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div>
                <h4 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#0f172a',
                  margin: '0 0 24px 0'
                }}>Project Documents</h4>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '20px'
                }}>
                  {(selectedProject.documents || []).map((doc, index) => (
                    <div key={index} style={{
                      background: '#f8fafc',
                      padding: '20px',
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '12px'
                      }}>
                        <div style={{
                          width: '40px',
                          height: '40px',
                          background: '#dc2626',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginRight: '12px'
                        }}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                            <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
                          </svg>
                        </div>
                        <div>
                          <h5 style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: '#0f172a',
                            margin: '0'
                          }}>{doc.name || 'Document'}</h5>
                          <p style={{
                            fontSize: '12px',
                            color: '#64748b',
                            margin: '0'
                          }}>{doc.type || 'PDF'}</p>
                        </div>
                      </div>
                      
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: '500',
                          background: '#dcfce7',
                          color: '#166534'
                        }}>
                          Uploaded
                        </span>
                        
                        <button style={{
                          background: 'transparent',
                          border: '1px solid #e2e8f0',
                          borderRadius: '6px',
                          padding: '6px 12px',
                          fontSize: '12px',
                          color: '#64748b',
                          cursor: 'pointer'
                        }}>
                          Download
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div style={{
                  marginTop: '24px',
                  padding: '20px',
                  background: '#f0f9ff',
                  borderRadius: '12px',
                  border: '1px solid #0ea5e9'
                }}>
                  <h5 style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#0c4a6e',
                    margin: '0 0 12px 0'
                  }}>Upload New Document</h5>
                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center'
                  }}>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.png"
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        border: '1px solid #0ea5e9',
                        borderRadius: '6px',
                        fontSize: '14px'
                      }}
                    />
                    <button style={{
                      background: '#0ea5e9',
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}>
                      Upload
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'gallery' && (
              <div>
                <h4 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#0f172a',
                  margin: '0 0 24px 0'
                }}>Project Photo Gallery</h4>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                  gap: '20px',
                  marginBottom: '24px'
                }}>
                  {(selectedProject.gallery || []).map((photo, index) => (
                    <div key={index} style={{
                      background: '#f1f5f9',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '1px solid #e2e8f0',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}>
                      <div style={{
                        height: '180px',
                        background: 'linear-gradient(135deg, #e2e8f0, #cbd5e1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                          <circle cx="8.5" cy="8.5" r="1.5"/>
                          <path d="M21 15l-5-5L5 21"/>
                        </svg>
                      </div>
                      <div style={{ padding: '16px' }}>
                        <h5 style={{
                          fontSize: '14px',
                          fontWeight: '600',
                          color: '#0f172a',
                          margin: '0 0 4px 0'
                        }}>{photo.title || 'Project Photo'}</h5>
                        <p style={{
                          fontSize: '12px',
                          color: '#64748b',
                          margin: '0 0 8px 0'
                        }}>{photo.uploadDate ? new Date(photo.uploadDate).toLocaleDateString() : 'No date'}</p>
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: '12px',
                          fontSize: '11px',
                          fontWeight: '500',
                          background: '#e2e8f0',
                          color: '#475569',
                          textTransform: 'capitalize'
                        }}>
                          Photo
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div style={{
                  padding: '20px',
                  background: '#f0fdf4',
                  borderRadius: '12px',
                  border: '1px solid #22c55e'
                }}>
                  <h5 style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#166534',
                    margin: '0 0 12px 0'
                  }}>Upload New Photos</h5>
                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center'
                  }}>
                    <input
                      type="file"
                      accept=".jpg,.png,.jpeg"
                      multiple
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        border: '1px solid #22c55e',
                        borderRadius: '6px',
                        fontSize: '14px'
                      }}
                    />
                    <select style={{
                      padding: '8px 12px',
                      border: '1px solid #22c55e',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}>
                      <option value="baseline">Baseline</option>
                      <option value="progress">Progress</option>
                      <option value="monitoring">Monitoring</option>
                      <option value="aerial">Aerial</option>
                    </select>
                    <button style={{
                      background: '#22c55e',
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}>
                      Upload
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Analytics;