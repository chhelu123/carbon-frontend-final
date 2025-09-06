import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      title: "Blockchain-Verified Projects",
      description: "Every restoration project is immutably recorded on Polygon blockchain with IPFS documentation",
      icon: "🔗"
    },
    {
      title: "Tokenized Carbon Credits",
      description: "ERC-20 BCC tokens representing verified carbon sequestration from blue carbon ecosystems",
      icon: "🪙"
    },
    {
      title: "NCCR Verification",
      description: "Official verification by National Centre for Coastal Research ensures project authenticity",
      icon: "✅"
    },
    {
      title: "Transparent Trading",
      description: "Decentralized marketplace for buying, selling, and retiring carbon credits with full transparency",
      icon: "📊"
    }
  ];

  const stats = [
    { value: "50K+", label: "Hectares Restored", color: "#10b981" },
    { value: "2.1M", label: "Credits Issued", color: "#3b82f6" },
    { value: "₹45Cr", label: "Funds Mobilized", color: "#f59e0b" },
    { value: "150+", label: "Active Projects", color: "#ef4444" }
  ];

  return (
    <div style={{
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
      color: 'white',
      minHeight: '100vh'
    }}>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(20px)',
        zIndex: 1000,
        padding: '16px 0',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 24px'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #10b981, #3b82f6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Blue Carbon MRV
          </div>
          
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            <a href="#features" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Features</a>
            <a href="#how-it-works" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>How It Works</a>
            <a href="#stats" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Impact</a>
            <Link
              to="/login"
              style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: 'white',
                padding: '10px 20px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: '600',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
              }}
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        padding: '120px 24px 80px',
        textAlign: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #10b981, #3b82f6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '16px',
          fontWeight: '600',
          marginBottom: '24px',
          textTransform: 'uppercase',
          letterSpacing: '2px'
        }}>
          Blockchain-Powered Carbon Credits
        </div>
        
        <h1 style={{
          fontSize: '64px',
          fontWeight: '800',
          lineHeight: '1.1',
          margin: '0 0 32px 0',
          background: 'linear-gradient(135deg, #ffffff, #cbd5e1)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Restore Blue Carbon<br />Ecosystems in India
        </h1>
        
        <p style={{
          fontSize: '20px',
          color: '#94a3b8',
          maxWidth: '600px',
          margin: '0 auto 48px',
          lineHeight: '1.6'
        }}>
          The first blockchain-based MRV system for mangrove and coastal restoration projects. 
          Transparent, verifiable, and tradeable carbon credits from India's blue carbon ecosystems.
        </p>
        
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/signup"
            style={{
              background: 'linear-gradient(135deg, #10b981, #059669)',
              color: 'white',
              padding: '16px 32px',
              borderRadius: '12px',
              textDecoration: 'none',
              fontSize: '16px',
              fontWeight: '600',
              boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 12px 32px rgba(16, 185, 129, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 24px rgba(16, 185, 129, 0.3)';
            }}
          >
            Start Your Project
          </Link>
          
          <Link
            to="/login"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              padding: '16px 32px',
              borderRadius: '12px',
              textDecoration: 'none',
              fontSize: '16px',
              fontWeight: '600',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
          >
            Explore Marketplace
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" style={{
        padding: '80px 24px',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(20px)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '32px'
        }}>
          {stats.map((stat, index) => (
            <div key={index} style={{
              textAlign: 'center',
              padding: '32px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{
                fontSize: '48px',
                fontWeight: '800',
                color: stat.color,
                marginBottom: '8px'
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: '16px',
                color: '#cbd5e1',
                fontWeight: '500'
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{
        padding: '80px 24px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: '700',
            margin: '0 0 24px 0'
          }}>
            Revolutionary Technology
          </h2>
          <p style={{
            fontSize: '18px',
            color: '#94a3b8',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Combining blockchain transparency with scientific rigor for the future of carbon markets
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '32px'
        }}>
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                background: activeFeature === index ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                padding: '32px',
                borderRadius: '20px',
                border: activeFeature === index ? '1px solid #10b981' : '1px solid rgba(255, 255, 255, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={() => setActiveFeature(index)}
            >
              <div style={{
                fontSize: '48px',
                marginBottom: '20px'
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                margin: '0 0 16px 0',
                color: activeFeature === index ? '#10b981' : 'white'
              }}>
                {feature.title}
              </h3>
              <p style={{
                color: '#94a3b8',
                lineHeight: '1.6',
                margin: 0
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tokenization Section */}
      <section style={{
        padding: '80px 24px',
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(59, 130, 246, 0.1))'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{
              fontSize: '48px',
              fontWeight: '700',
              margin: '0 0 24px 0'
            }}>
              Blockchain Tokenization
            </h2>
            <p style={{
              fontSize: '18px',
              color: '#94a3b8',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Revolutionary ERC-20 tokenization transforms carbon sequestration into tradeable digital assets
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'center',
            marginBottom: '64px'
          }}>
            <div>
              <h3 style={{
                fontSize: '32px',
                fontWeight: '600',
                margin: '0 0 24px 0',
                color: '#10b981'
              }}>
                BCC Token (Blue Carbon Credit)
              </h3>
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                marginBottom: '24px'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}>
                  <span style={{ color: '#94a3b8' }}>Token Standard:</span>
                  <span style={{ color: '#10b981', fontWeight: '600' }}>ERC-20</span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}>
                  <span style={{ color: '#94a3b8' }}>Network:</span>
                  <span style={{ color: '#10b981', fontWeight: '600' }}>Polygon Amoy</span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}>
                  <span style={{ color: '#94a3b8' }}>Contract:</span>
                  <span style={{ color: '#10b981', fontWeight: '600', fontSize: '12px' }}>0x8d7d94C2AaE8E94ba2dD8cf3A7C5AA36A71B1cda</span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between'
                }}>
                  <span style={{ color: '#94a3b8' }}>Decimals:</span>
                  <span style={{ color: '#10b981', fontWeight: '600' }}>0 (Whole Credits)</span>
                </div>
              </div>
              <p style={{
                color: '#cbd5e1',
                lineHeight: '1.6',
                margin: 0
              }}>
                Each BCC token represents 1 tonne of CO₂ sequestered through verified blue carbon restoration projects. 
                Tokens are minted only after NCCR verification and can be traded, transferred, or permanently retired.
              </p>
            </div>
            
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '32px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{
                fontSize: '48px',
                textAlign: 'center',
                marginBottom: '24px'
              }}>🪙</div>
              <h4 style={{
                fontSize: '20px',
                fontWeight: '600',
                textAlign: 'center',
                margin: '0 0 16px 0',
                color: '#3b82f6'
              }}>Token Lifecycle</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { step: '1', text: 'Project Verification', color: '#10b981' },
                  { step: '2', text: 'Token Minting', color: '#3b82f6' },
                  { step: '3', text: 'Marketplace Trading', color: '#f59e0b' },
                  { step: '4', text: 'Credit Retirement', color: '#ef4444' }
                ].map((item, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      background: item.color,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: 'white'
                    }}>
                      {item.step}
                    </div>
                    <span style={{ color: '#cbd5e1', fontSize: '14px' }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tokenization Benefits */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {[
              {
                icon: '🔒',
                title: 'Immutable Records',
                description: 'All transactions permanently recorded on Polygon blockchain with full transparency and auditability'
              },
              {
                icon: '⚡',
                title: 'Instant Transfers',
                description: 'Fast, low-cost transfers using Polygon network with sub-second confirmation times'
              },
              {
                icon: '🌐',
                title: 'Global Accessibility',
                description: 'Trade credits 24/7 globally with anyone having a Web3 wallet, no intermediaries required'
              },
              {
                icon: '🔥',
                title: 'Provable Retirement',
                description: 'Credits are permanently burned when retired, preventing double-counting with blockchain proof'
              }
            ].map((benefit, index) => (
              <div key={index} style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '32px',
                  marginBottom: '16px'
                }}>
                  {benefit.icon}
                </div>
                <h4 style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  margin: '0 0 12px 0',
                  color: 'white'
                }}>
                  {benefit.title}
                </h4>
                <p style={{
                  color: '#94a3b8',
                  fontSize: '14px',
                  lineHeight: '1.5',
                  margin: 0
                }}>
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" style={{
        padding: '80px 24px',
        background: 'rgba(255, 255, 255, 0.05)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: '700',
            margin: '0 0 64px 0'
          }}>
            How It Works
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px'
          }}>
            {[
              {
                step: "01",
                title: "Submit Project",
                description: "Developers submit restoration projects with detailed documentation and site data",
                color: "#10b981"
              },
              {
                step: "02",
                title: "NCCR Verification",
                description: "National Centre for Coastal Research verifies project authenticity and impact",
                color: "#3b82f6"
              },
              {
                step: "03",
                title: "Credits Issued",
                description: "Verified projects receive ERC-20 BCC tokens representing carbon sequestration",
                color: "#f59e0b"
              },
              {
                step: "04",
                title: "Trade & Retire",
                description: "Credits can be traded on marketplace or retired for carbon offset claims",
                color: "#ef4444"
              }
            ].map((item, index) => (
              <div key={index} style={{
                position: 'relative',
                padding: '32px 24px',
                textAlign: 'left'
              }}>
                <div style={{
                  fontSize: '72px',
                  fontWeight: '800',
                  color: item.color,
                  opacity: 0.2,
                  position: 'absolute',
                  top: '0',
                  left: '0',
                  lineHeight: '1'
                }}>
                  {item.step}
                </div>
                <div style={{
                  position: 'relative',
                  zIndex: 1,
                  paddingTop: '40px'
                }}>
                  <h3 style={{
                    fontSize: '24px',
                    fontWeight: '600',
                    margin: '0 0 16px 0',
                    color: item.color
                  }}>
                    {item.title}
                  </h3>
                  <p style={{
                    color: '#94a3b8',
                    lineHeight: '1.6',
                    margin: 0
                  }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '80px 24px',
        textAlign: 'center',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <h2 style={{
          fontSize: '40px',
          fontWeight: '700',
          margin: '0 0 24px 0'
        }}>
          Ready to Make an Impact?
        </h2>
        <p style={{
          fontSize: '18px',
          color: '#94a3b8',
          margin: '0 0 40px 0',
          lineHeight: '1.6'
        }}>
          Join India's leading blockchain-based carbon credit platform and contribute to coastal ecosystem restoration
        </p>
        
        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link
            to="/signup"
            style={{
              background: 'linear-gradient(135deg, #10b981, #059669)',
              color: 'white',
              padding: '16px 32px',
              borderRadius: '12px',
              textDecoration: 'none',
              fontSize: '16px',
              fontWeight: '600',
              boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)'
            }}
          >
            Start Your Project
          </Link>
          <Link
            to="/login"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              padding: '16px 32px',
              borderRadius: '12px',
              textDecoration: 'none',
              fontSize: '16px',
              fontWeight: '600',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            Explore Platform
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '40px 24px',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        background: 'rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px'
        }}>
          <div style={{
            fontSize: '20px',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #10b981, #3b82f6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Blue Carbon MRV
          </div>
          
          <div style={{
            display: 'flex',
            gap: '32px',
            alignItems: 'center'
          }}>
            <span style={{ color: '#64748b', fontSize: '14px' }}>
              Powered by Polygon • Verified by NCCR
            </span>
            <div style={{
              display: 'flex',
              gap: '16px'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>🔗</div>
              <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>🌊</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;