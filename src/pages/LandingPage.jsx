import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      background: '#0f172a',
      color: '#ffffff',
      minHeight: '100vh',
      lineHeight: '1.6'
    }}>
      {/* Government Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
        color: 'white',
        padding: '12px 0',
        fontSize: '13px',
        textAlign: 'center',
        fontWeight: '500'
      }}>
        🇮🇳 Government of India | Ministry of Earth Sciences | National Centre for Coastal Research
      </div>

      {/* Navigation */}
      <nav style={{
        position: 'sticky',
        top: 0,
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(20px)',
        zIndex: 1000,
        borderBottom: '1px solid rgba(59, 130, 246, 0.2)',
        boxShadow: scrollY > 0 ? '0 8px 32px rgba(0, 0, 0, 0.3)' : 'none'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 32px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px',
              fontWeight: '700',
              boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)'
            }}>
              🌊
            </div>
            <div>
              <div style={{
                fontSize: '24px',
                fontWeight: '700',
                color: '#ffffff',
                lineHeight: '1.2'
              }}>
                Blue Carbon MRV
              </div>
              <div style={{
                fontSize: '12px',
                color: '#94a3b8',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: '600'
              }}>
                Blockchain-Powered Carbon Registry
              </div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
            <a href="#overview" style={{ color: '#e2e8f0', textDecoration: 'none', fontSize: '15px', fontWeight: '500', transition: 'color 0.2s' }}>Overview</a>
            <a href="#methodology" style={{ color: '#e2e8f0', textDecoration: 'none', fontSize: '15px', fontWeight: '500', transition: 'color 0.2s' }}>Methodology</a>
            <a href="#calculations" style={{ color: '#e2e8f0', textDecoration: 'none', fontSize: '15px', fontWeight: '500', transition: 'color 0.2s' }}>Calculations</a>
            <a href="#verification" style={{ color: '#e2e8f0', textDecoration: 'none', fontSize: '15px', fontWeight: '500', transition: 'color 0.2s' }}>Verification</a>
            <Link
              to="/login"
              style={{
                background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '15px',
                fontWeight: '600',
                border: 'none',
                boxShadow: '0 4px 16px rgba(59, 130, 246, 0.3)',
                transition: 'all 0.2s'
              }}
            >
              Access Platform
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        padding: '120px 32px 80px',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
          pointerEvents: 'none'
        }}></div>
        
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 500px',
          gap: '80px',
          alignItems: 'center',
          position: 'relative'
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(59, 130, 246, 0.1)',
              color: '#60a5fa',
              padding: '8px 20px',
              borderRadius: '50px',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '32px',
              border: '1px solid rgba(59, 130, 246, 0.2)'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                background: '#3b82f6',
                borderRadius: '50%',
                animation: 'pulse 2s infinite'
              }}></div>
              NCCR Certified Platform
            </div>
            
            <h1 style={{
              fontSize: '64px',
              fontWeight: '800',
              lineHeight: '1.1',
              margin: '0 0 32px 0',
              color: '#ffffff',
              letterSpacing: '-0.02em'
            }}>
              Blue Carbon<br />
              <span style={{ 
                background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Ecosystem Registry
              </span>
            </h1>
            
            <p style={{
              fontSize: '20px',
              color: '#cbd5e1',
              margin: '0 0 48px 0',
              lineHeight: '1.7',
              maxWidth: '600px'
            }}>
              India's first blockchain-powered platform for monitoring, reporting, and verification of blue carbon restoration projects. Transparent, immutable, and scientifically validated carbon credit system.
            </p>
            
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
              <Link
                to="/signup"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
                  color: 'white',
                  padding: '16px 32px',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  border: 'none',
                  boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
                  transition: 'all 0.3s'
                }}
              >
                Register Project
              </Link>
              
              <Link
                to="/login"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#e2e8f0',
                  padding: '16px 32px',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s'
                }}
              >
                Access Dashboard
              </Link>
              
              <a
                href="#methodology"
                style={{
                  color: '#60a5fa',
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  marginLeft: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                Learn More →
              </a>
            </div>
          </div>
          
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '24px',
            padding: '40px',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
          }}>
            <h3 style={{
              fontSize: '24px',
              fontWeight: '700',
              margin: '0 0 32px 0',
              color: '#ffffff'
            }}>
              Technology Stack
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div>
                  <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '4px' }}>Blockchain Network</div>
                  <div style={{ fontWeight: '700', fontSize: '20px', color: '#60a5fa' }}>Polygon Amoy</div>
                </div>
                <div style={{ fontSize: '32px' }}>⛓️</div>
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div>
                  <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '4px' }}>Smart Contracts</div>
                  <div style={{ fontWeight: '700', fontSize: '20px', color: '#10b981' }}>ERC-20 & ERC-721</div>
                </div>
                <div style={{ fontSize: '32px' }}>📜</div>
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div>
                  <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '4px' }}>Payment System</div>
                  <div style={{ fontWeight: '700', fontSize: '20px', color: '#f59e0b' }}>POL & USDC</div>
                </div>
                <div style={{ fontSize: '32px' }}>💳</div>
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 0'
              }}>
                <div>
                  <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '4px' }}>Data Storage</div>
                  <div style={{ fontWeight: '700', fontSize: '20px', color: '#ef4444' }}>IPFS & MongoDB</div>
                </div>
                <div style={{ fontSize: '32px' }}>🗄️</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section id="overview" style={{
        padding: '120px 32px',
        background: '#1e293b'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{
              fontSize: '48px',
              fontWeight: '700',
              color: '#ffffff',
              margin: '0 0 24px 0'
            }}>
              Blue Carbon Ecosystems
            </h2>
            <p style={{
              fontSize: '20px',
              color: '#94a3b8',
              maxWidth: '800px',
              margin: '0 auto'
            }}>
              Coastal and marine ecosystems that capture and store carbon in biomass and sediments, 
              providing critical climate mitigation services while supporting biodiversity.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '32px'
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '40px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>🌊</div>
              <h3 style={{ fontSize: '24px', fontWeight: '600', color: '#ffffff', marginBottom: '16px' }}>Mangrove Forests</h3>
              <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                Store 3-10x more carbon per hectare than terrestrial forests. Our platform monitors 
                biomass growth, sediment accumulation, and carbon sequestration rates in real-time.
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '40px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>🌾</div>
              <h3 style={{ fontSize: '24px', fontWeight: '600', color: '#ffffff', marginBottom: '16px' }}>Seagrass Meadows</h3>
              <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                Capture carbon 35x faster than tropical rainforests. We track coverage area, 
                species diversity, and long-term carbon storage in marine sediments.
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '40px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>🧂</div>
              <h3 style={{ fontSize: '24px', fontWeight: '600', color: '#ffffff', marginBottom: '16px' }}>Salt Marshes</h3>
              <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                Highly productive ecosystems with exceptional carbon storage capacity. 
                Our sensors monitor tidal flows, vegetation health, and soil carbon content.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" style={{
        padding: '120px 32px',
        background: '#0f172a'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{
              fontSize: '48px',
              fontWeight: '700',
              color: '#ffffff',
              margin: '0 0 24px 0'
            }}>
              Scientific Methodology
            </h2>
            <p style={{
              fontSize: '20px',
              color: '#94a3b8',
              maxWidth: '800px',
              margin: '0 auto'
            }}>
              Our platform follows internationally recognized standards and protocols 
              for blue carbon measurement, reporting, and verification.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '60px',
            alignItems: 'center'
          }}>
            <div>
              <h3 style={{
                fontSize: '32px',
                fontWeight: '700',
                color: '#ffffff',
                marginBottom: '32px'
              }}>
                Measurement Standards
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    flexShrink: 0
                  }}>📊</div>
                  <div>
                    <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff', margin: '0 0 8px 0' }}>
                      IPCC Guidelines
                    </h4>
                    <p style={{ color: '#94a3b8', margin: 0 }}>
                      Following 2013 Wetlands Supplement for greenhouse gas inventories and carbon stock assessments.
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    flexShrink: 0
                  }}>🔬</div>
                  <div>
                    <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff', margin: '0 0 8px 0' }}>
                      VCS Methodology
                    </h4>
                    <p style={{ color: '#94a3b8', margin: 0 }}>
                      Verified Carbon Standard VM0033 for tidal wetland and seagrass restoration projects.
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    flexShrink: 0
                  }}>🛰️</div>
                  <div>
                    <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff', margin: '0 0 8px 0' }}>
                      Remote Sensing
                    </h4>
                    <p style={{ color: '#94a3b8', margin: 0 }}>
                      Satellite imagery and drone surveys for continuous monitoring of ecosystem health and coverage.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '40px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h4 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#ffffff',
                marginBottom: '24px'
              }}>
                Data Collection Process
              </h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  background: 'rgba(59, 130, 246, 0.1)',
                  borderRadius: '12px',
                  border: '1px solid rgba(59, 130, 246, 0.2)'
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    background: '#3b82f6',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>1</div>
                  <span style={{ color: '#e2e8f0', fontSize: '14px' }}>Field surveys and soil core sampling</span>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  background: 'rgba(16, 185, 129, 0.1)',
                  borderRadius: '12px',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    background: '#10b981',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>2</div>
                  <span style={{ color: '#e2e8f0', fontSize: '14px' }}>Laboratory analysis and carbon quantification</span>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  background: 'rgba(245, 158, 11, 0.1)',
                  borderRadius: '12px',
                  border: '1px solid rgba(245, 158, 11, 0.2)'
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    background: '#f59e0b',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>3</div>
                  <span style={{ color: '#e2e8f0', fontSize: '14px' }}>Blockchain recording and smart contract execution</span>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  borderRadius: '12px',
                  border: '1px solid rgba(239, 68, 68, 0.2)'
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    background: '#ef4444',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>4</div>
                  <span style={{ color: '#e2e8f0', fontSize: '14px' }}>Third-party verification and credit issuance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculations Section */}
      <section id="calculations" style={{
        padding: '120px 32px',
        background: '#1e293b'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{
              fontSize: '48px',
              fontWeight: '700',
              color: '#ffffff',
              margin: '0 0 24px 0'
            }}>
              Carbon Calculation Framework
            </h2>
            <p style={{
              fontSize: '20px',
              color: '#94a3b8',
              maxWidth: '800px',
              margin: '0 auto'
            }}>
              Precise mathematical models for quantifying carbon sequestration 
              across different blue carbon ecosystem types.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '40px'
          }}>
            {/* Mangrove Calculation */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '40px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#60a5fa',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                🌊 Mangrove Carbon Stock
              </h3>
              
              <div style={{
                background: 'rgba(0, 0, 0, 0.3)',
                padding: '24px',
                borderRadius: '12px',
                marginBottom: '20px',
                fontFamily: 'monospace'
              }}>
                <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>Total Carbon Stock (tC/ha):</div>
                <div style={{ color: '#ffffff', fontSize: '16px', fontWeight: '600' }}>
                  C<sub>total</sub> = C<sub>above</sub> + C<sub>below</sub> + C<sub>soil</sub>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div style={{ color: '#10b981', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                    Above-ground Biomass: 150-300 tC/ha
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                    Trunk, branches, leaves, and pneumatophores
                  </div>
                </div>
                
                <div>
                  <div style={{ color: '#f59e0b', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                    Below-ground Biomass: 50-150 tC/ha
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                    Root systems and underground structures
                  </div>
                </div>
                
                <div>
                  <div style={{ color: '#ef4444', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                    Soil Carbon: 200-800 tC/ha
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                    Organic matter in sediment (0-1m depth)
                  </div>
                </div>
              </div>
            </div>

            {/* Seagrass Calculation */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '40px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#10b981',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                🌾 Seagrass Sequestration Rate
              </h3>
              
              <div style={{
                background: 'rgba(0, 0, 0, 0.3)',
                padding: '24px',
                borderRadius: '12px',
                marginBottom: '20px',
                fontFamily: 'monospace'
              }}>
                <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>Annual Sequestration (tCO₂/ha/yr):</div>
                <div style={{ color: '#ffffff', fontSize: '16px', fontWeight: '600' }}>
                  S<sub>annual</sub> = (ΔC<sub>soil</sub> × BD × D) × 3.67
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div style={{ color: '#60a5fa', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                    ΔC<sub>soil</sub>: 0.5-2.0% organic carbon change
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                    Annual increase in soil organic carbon
                  </div>
                </div>
                
                <div>
                  <div style={{ color: '#f59e0b', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                    BD: 0.8-1.2 g/cm³ bulk density
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                    Sediment bulk density measurement
                  </div>
                </div>
                
                <div>
                  <div style={{ color: '#ef4444', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                    D: 100 cm measurement depth
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                    Standard soil profile depth for assessment
                  </div>
                </div>
              </div>
            </div>

            {/* Credit Calculation */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '40px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              gridColumn: 'span 2'
            }}>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#f59e0b',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                💰 Carbon Credit Calculation
              </h3>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '40px'
              }}>
                <div>
                  <div style={{
                    background: 'rgba(0, 0, 0, 0.3)',
                    padding: '24px',
                    borderRadius: '12px',
                    marginBottom: '20px',
                    fontFamily: 'monospace'
                  }}>
                    <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>Credits Issued (tCO₂e):</div>
                    <div style={{ color: '#ffffff', fontSize: '16px', fontWeight: '600' }}>
                      Credits = (C<sub>project</sub> - C<sub>baseline</sub>) × A × CF × (1 - Buffer)
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#94a3b8', fontSize: '14px' }}>Project Carbon Stock:</span>
                      <span style={{ color: '#10b981', fontSize: '14px', fontWeight: '600' }}>C<sub>project</sub></span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#94a3b8', fontSize: '14px' }}>Baseline Carbon Stock:</span>
                      <span style={{ color: '#ef4444', fontSize: '14px', fontWeight: '600' }}>C<sub>baseline</sub></span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#94a3b8', fontSize: '14px' }}>Project Area:</span>
                      <span style={{ color: '#60a5fa', fontSize: '14px', fontWeight: '600' }}>A (hectares)</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#94a3b8', fontSize: '14px' }}>Conversion Factor:</span>
                      <span style={{ color: '#f59e0b', fontSize: '14px', fontWeight: '600' }}>CF = 3.67</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#94a3b8', fontSize: '14px' }}>Buffer Pool:</span>
                      <span style={{ color: '#ef4444', fontSize: '14px', fontWeight: '600' }}>10-20%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#ffffff',
                    marginBottom: '20px'
                  }}>
                    Quality Assurance Parameters
                  </h4>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{
                      padding: '16px',
                      background: 'rgba(59, 130, 246, 0.1)',
                      borderRadius: '8px',
                      border: '1px solid rgba(59, 130, 246, 0.2)'
                    }}>
                      <div style={{ color: '#60a5fa', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                        Additionality Test
                      </div>
                      <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                        Project wouldn't occur without carbon finance
                      </div>
                    </div>

                    <div style={{
                      padding: '16px',
                      background: 'rgba(16, 185, 129, 0.1)',
                      borderRadius: '8px',
                      border: '1px solid rgba(16, 185, 129, 0.2)'
                    }}>
                      <div style={{ color: '#10b981', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                        Permanence Assurance
                      </div>
                      <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                        Long-term protection and monitoring protocols
                      </div>
                    </div>

                    <div style={{
                      padding: '16px',
                      background: 'rgba(245, 158, 11, 0.1)',
                      borderRadius: '8px',
                      border: '1px solid rgba(245, 158, 11, 0.2)'
                    }}>
                      <div style={{ color: '#f59e0b', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                        Leakage Prevention
                      </div>
                      <div style={{ color: '#94a3b8', fontSize: '13px' }}>
                        No displacement of emissions to other areas
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verification Section */}
      <section id="verification" style={{
        padding: '120px 32px',
        background: '#0f172a'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{
              fontSize: '48px',
              fontWeight: '700',
              color: '#ffffff',
              margin: '0 0 24px 0'
            }}>
              Blockchain Verification
            </h2>
            <p style={{
              fontSize: '20px',
              color: '#94a3b8',
              maxWidth: '800px',
              margin: '0 auto'
            }}>
              Immutable, transparent, and automated verification process powered by 
              smart contracts and distributed ledger technology.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            marginBottom: '80px'
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '32px',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>🔗</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#ffffff', marginBottom: '12px' }}>
                Immutable Records
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                All project data, measurements, and transactions permanently recorded on blockchain
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '32px',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>🤖</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#ffffff', marginBottom: '12px' }}>
                Smart Contracts
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                Automated verification and credit issuance based on predefined scientific criteria
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '32px',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>👥</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#ffffff', marginBottom: '12px' }}>
                Multi-Party Consensus
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                Distributed verification by NCCR scientists, third-party auditors, and validators
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '32px',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>🔍</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#ffffff', marginBottom: '12px' }}>
                Real-time Monitoring
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                IoT sensors and satellite data continuously validate project performance
              </p>
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            padding: '60px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            textAlign: 'center'
          }}>
            <h3 style={{
              fontSize: '32px',
              fontWeight: '700',
              color: '#ffffff',
              marginBottom: '24px'
            }}>
              Ready to Start Your Blue Carbon Project?
            </h3>
            <p style={{
              fontSize: '18px',
              color: '#94a3b8',
              marginBottom: '40px',
              maxWidth: '600px',
              margin: '0 auto 40px'
            }}>
              Join India's leading blue carbon registry and contribute to climate action 
              while generating verified carbon credits.
            </p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                to="/signup"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
                  color: 'white',
                  padding: '16px 32px',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  border: 'none',
                  boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)'
                }}
              >
                Register Your Project
              </Link>
              
              <Link
                to="/login"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#e2e8f0',
                  padding: '16px 32px',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                Access Platform
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: '#1e293b',
        padding: '60px 32px 40px',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            marginBottom: '32px'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}>🌊</div>
            <div>
              <div style={{
                fontSize: '24px',
                fontWeight: '700',
                color: '#ffffff'
              }}>
                Blue Carbon MRV
              </div>
              <div style={{
                fontSize: '12px',
                color: '#94a3b8',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                National Centre for Coastal Research
              </div>
            </div>
          </div>
          
          <p style={{
            color: '#94a3b8',
            fontSize: '14px',
            margin: '0 0 20px 0'
          }}>
            © 2024 National Centre for Coastal Research, Ministry of Earth Sciences, Government of India
          </p>
          
          <p style={{
            color: '#64748b',
            fontSize: '12px',
            margin: 0
          }}>
            Powered by blockchain technology for transparent and verifiable blue carbon monitoring
          </p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;