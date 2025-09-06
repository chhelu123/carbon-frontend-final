import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProject } from '../services/api';

function CreateProject() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Information
    name: '',
    description: '',
    projectType: 'mangrove',
    
    // Location Details
    location: '',
    state: '',
    district: '',
    coordinates: '',
    nearestCity: '',
    
    // Project Specifications
    area: '',
    species: '',
    plantingDensity: '',
    expectedCredits: '',
    projectDuration: '',
    
    // Environmental Details
    soilType: '',
    waterSource: '',
    climateZone: '',
    biodiversityImpact: '',
    
    // Technical Details
    restorationMethod: '',
    monitoringPlan: '',
    maintenancePlan: '',
    
    // Stakeholder Information
    communityInvolvement: '',
    localPartners: '',
    governmentApprovals: '',
    
    // Financial Details
    totalBudget: '',
    fundingSources: '',
    
    // Timeline
    startDate: '',
    completionDate: '',
    
    // Additional Information
    challenges: '',
    sustainabilityMeasures: '',
    previousExperience: '',
    
    // Milestones
    milestones: [{
      title: '',
      description: '',
      targetDate: ''
    }]
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'area' && { expectedCredits: Math.floor(value * 40) })
    }));
  };

  const handleMilestoneChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) => 
        i === index ? { ...milestone, [field]: value } : milestone
      )
    }));
  };

  const addMilestone = () => {
    setFormData(prev => ({
      ...prev,
      milestones: [...prev.milestones, { title: '', description: '', targetDate: '' }]
    }));
  };

  const removeMilestone = (index) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const projectData = {
        ...formData,
        developerId: user.id
      };
      await createProject(projectData);
      alert('Project submitted successfully for verification!');
      navigate('/dashboard');
    } catch (error) {
      alert('Failed to create project: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const renderStepIndicator = () => (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '40px'
    }}>
      {[1, 2, 3, 4].map(step => (
        <div key={step} style={{
          display: 'flex',
          alignItems: 'center'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: step <= currentStep ? '#059669' : '#e5e7eb',
            color: step <= currentStep ? 'white' : '#9ca3af',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            fontWeight: '600'
          }}>
            {step}
          </div>
          {step < 4 && (
            <div style={{
              width: '60px',
              height: '2px',
              background: step < currentStep ? '#059669' : '#e5e7eb',
              margin: '0 8px'
            }}></div>
          )}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div>
      <h3 style={{
        fontSize: '20px',
        fontWeight: '600',
        color: '#0f172a',
        marginBottom: '24px'
      }}>Basic Project Information</h3>
      
      <div style={{ display: 'grid', gap: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Project Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Sundarbans Mangrove Restoration Phase 2"
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Project Type *
            </label>
            <select
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box', background: 'white'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            >
              <option value="mangrove">Mangrove Restoration</option>
              <option value="seagrass">Seagrass Conservation</option>
              <option value="saltmarsh">Salt Marsh Restoration</option>
              <option value="coastal">Coastal Wetland Protection</option>
              <option value="blue-forest">Blue Forest Initiative</option>
            </select>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
            Project Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide a comprehensive description of your restoration project, including objectives, methodology, and expected environmental impact"
            required
            rows="5"
            style={{
              width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
              fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
              resize: 'vertical', fontFamily: 'inherit'
            }}
            onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
            onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Project Duration (years) *
            </label>
            <input
              type="number"
              name="projectDuration"
              value={formData.projectDuration}
              onChange={handleChange}
              placeholder="5"
              min="1"
              max="50"
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Total Budget (INR) *
            </label>
            <input
              type="number"
              name="totalBudget"
              value={formData.totalBudget}
              onChange={handleChange}
              placeholder="5000000"
              min="100000"
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div>
      <h3 style={{
        fontSize: '20px',
        fontWeight: '600',
        color: '#0f172a',
        marginBottom: '24px'
      }}>Location & Environmental Details</h3>
      
      <div style={{ display: 'grid', gap: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              State *
            </label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="West Bengal"
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              District *
            </label>
            <input
              type="text"
              name="district"
              value={formData.district}
              onChange={handleChange}
              placeholder="South 24 Parganas"
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Nearest City
            </label>
            <input
              type="text"
              name="nearestCity"
              value={formData.nearestCity}
              onChange={handleChange}
              placeholder="Kolkata"
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              GPS Coordinates *
            </label>
            <input
              type="text"
              name="coordinates"
              value={formData.coordinates}
              onChange={handleChange}
              placeholder="22.2587° N, 88.3639° E"
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Area (hectares) *
            </label>
            <input
              type="number"
              name="area"
              value={formData.area}
              onChange={handleChange}
              placeholder="50"
              min="0.1"
              step="0.1"
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Soil Type *
            </label>
            <select
              name="soilType"
              value={formData.soilType}
              onChange={handleChange}
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box', background: 'white'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            >
              <option value="">Select soil type</option>
              <option value="clay">Clay</option>
              <option value="sandy">Sandy</option>
              <option value="loamy">Loamy</option>
              <option value="saline">Saline</option>
              <option value="muddy">Muddy</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Water Source *
            </label>
            <select
              name="waterSource"
              value={formData.waterSource}
              onChange={handleChange}
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box', background: 'white'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            >
              <option value="">Select water source</option>
              <option value="tidal">Tidal water</option>
              <option value="freshwater">Freshwater</option>
              <option value="brackish">Brackish water</option>
              <option value="rainwater">Rainwater</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Climate Zone *
            </label>
            <select
              name="climateZone"
              value={formData.climateZone}
              onChange={handleChange}
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box', background: 'white'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            >
              <option value="">Select climate zone</option>
              <option value="tropical">Tropical</option>
              <option value="subtropical">Subtropical</option>
              <option value="temperate">Temperate</option>
              <option value="arid">Arid</option>
            </select>
          </div>
        </div>

        {formData.expectedCredits && (
          <div style={{
            background: '#f0fdf4',
            padding: '20px',
            borderRadius: '12px',
            border: '1px solid #22c55e'
          }}>
            <div style={{
              fontSize: '14px',
              color: '#166534',
              fontWeight: '600',
              marginBottom: '8px'
            }}>Expected Carbon Credits</div>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#15803d'
            }}>{formData.expectedCredits.toLocaleString()} CCI</div>
            <div style={{
              fontSize: '12px',
              color: '#166534',
              marginTop: '4px'
            }}>Based on {formData.area} hectares × 40 credits/hectare</div>
          </div>
        )}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div>
      <h3 style={{
        fontSize: '20px',
        fontWeight: '600',
        color: '#0f172a',
        marginBottom: '24px'
      }}>Technical & Implementation Details</h3>
      
      <div style={{ display: 'grid', gap: '24px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
            Species to be Planted *
          </label>
          <textarea
            name="species"
            value={formData.species}
            onChange={handleChange}
            placeholder="e.g., Rhizophora mucronata, Avicennia marina, Sonneratia apetala - provide scientific names and expected quantities"
            required
            rows="3"
            style={{
              width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
              fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
              resize: 'vertical', fontFamily: 'inherit'
            }}
            onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
            onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Planting Density (plants/hectare) *
            </label>
            <input
              type="number"
              name="plantingDensity"
              value={formData.plantingDensity}
              onChange={handleChange}
              placeholder="2500"
              min="500"
              max="10000"
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Restoration Method *
            </label>
            <select
              name="restorationMethod"
              value={formData.restorationMethod}
              onChange={handleChange}
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box', background: 'white'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            >
              <option value="">Select method</option>
              <option value="direct-seeding">Direct Seeding</option>
              <option value="nursery-transplant">Nursery Transplantation</option>
              <option value="natural-regeneration">Natural Regeneration</option>
              <option value="assisted-regeneration">Assisted Regeneration</option>
            </select>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
            Monitoring Plan *
          </label>
          <textarea
            name="monitoringPlan"
            value={formData.monitoringPlan}
            onChange={handleChange}
            placeholder="Describe your monitoring methodology, frequency of assessments, parameters to be measured, and reporting schedule"
            required
            rows="4"
            style={{
              width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
              fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
              resize: 'vertical', fontFamily: 'inherit'
            }}
            onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
            onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
            Maintenance Plan *
          </label>
          <textarea
            name="maintenancePlan"
            value={formData.maintenancePlan}
            onChange={handleChange}
            placeholder="Detail your long-term maintenance strategy, including replanting, protection measures, and community involvement"
            required
            rows="4"
            style={{
              width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
              fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
              resize: 'vertical', fontFamily: 'inherit'
            }}
            onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
            onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Project Start Date *
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Expected Completion Date *
            </label>
            <input
              type="date"
              name="completionDate"
              value={formData.completionDate}
              onChange={handleChange}
              required
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div>
      <h3 style={{
        fontSize: '20px',
        fontWeight: '600',
        color: '#0f172a',
        marginBottom: '24px'
      }}>Stakeholders & Additional Information</h3>
      
      <div style={{ display: 'grid', gap: '24px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
            Community Involvement *
          </label>
          <textarea
            name="communityInvolvement"
            value={formData.communityInvolvement}
            onChange={handleChange}
            placeholder="Describe how local communities will be involved in the project, including employment opportunities and capacity building"
            required
            rows="3"
            style={{
              width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
              fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
              resize: 'vertical', fontFamily: 'inherit'
            }}
            onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
            onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Local Partners
            </label>
            <textarea
              name="localPartners"
              value={formData.localPartners}
              onChange={handleChange}
              placeholder="List local NGOs, government bodies, or community organizations involved"
              rows="3"
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
                resize: 'vertical', fontFamily: 'inherit'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
              Government Approvals *
            </label>
            <textarea
              name="governmentApprovals"
              value={formData.governmentApprovals}
              onChange={handleChange}
              placeholder="List all required permits, clearances, and approvals obtained or in process"
              required
              rows="3"
              style={{
                width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
                fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
                resize: 'vertical', fontFamily: 'inherit'
              }}
              onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
            Funding Sources *
          </label>
          <textarea
            name="fundingSources"
            value={formData.fundingSources}
            onChange={handleChange}
            placeholder="Detail your funding sources including grants, private investment, government funding, etc."
            required
            rows="3"
            style={{
              width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
              fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
              resize: 'vertical', fontFamily: 'inherit'
            }}
            onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
            onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
            Biodiversity Impact Assessment
          </label>
          <textarea
            name="biodiversityImpact"
            value={formData.biodiversityImpact}
            onChange={handleChange}
            placeholder="Describe expected impact on local biodiversity, wildlife habitat, and ecosystem services"
            rows="3"
            style={{
              width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
              fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
              resize: 'vertical', fontFamily: 'inherit'
            }}
            onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
            onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
            Potential Challenges & Mitigation
          </label>
          <textarea
            name="challenges"
            value={formData.challenges}
            onChange={handleChange}
            placeholder="Identify potential risks and challenges, and describe your mitigation strategies"
            rows="3"
            style={{
              width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
              fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
              resize: 'vertical', fontFamily: 'inherit'
            }}
            onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
            onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
            Previous Experience
          </label>
          <textarea
            name="previousExperience"
            value={formData.previousExperience}
            onChange={handleChange}
            placeholder="Describe your organization's previous experience with similar restoration projects"
            rows="3"
            style={{
              width: '100%', padding: '16px 20px', border: '2px solid #e5e7eb', borderRadius: '12px',
              fontSize: '16px', outline: 'none', transition: 'all 0.2s ease', boxSizing: 'border-box',
              resize: 'vertical', fontFamily: 'inherit'
            }}
            onFocus={(e) => { e.target.style.borderColor = '#059669'; e.target.style.boxShadow = '0 0 0 3px rgba(5,150,105,0.1)'; }}
            onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
              Project Milestones
            </label>
            <button
              type="button"
              onClick={addMilestone}
              style={{
                background: '#059669', color: 'white', border: 'none', padding: '8px 16px',
                borderRadius: '8px', fontSize: '12px', fontWeight: '600', cursor: 'pointer'
              }}
            >
              Add Milestone
            </button>
          </div>
          {formData.milestones.map((milestone, index) => (
            <div key={index} style={{
              background: '#f8fafc', padding: '20px', borderRadius: '12px', marginBottom: '16px',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#374151' }}>Milestone {index + 1}</h4>
                {formData.milestones.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMilestone(index)}
                    style={{
                      background: '#ef4444', color: 'white', border: 'none', padding: '4px 8px',
                      borderRadius: '6px', fontSize: '12px', cursor: 'pointer'
                    }}
                  >
                    Remove
                  </button>
                )}
              </div>
              <div style={{ display: 'grid', gap: '16px' }}>
                <input
                  type="text"
                  placeholder="Milestone title"
                  value={milestone.title}
                  onChange={(e) => handleMilestoneChange(index, 'title', e.target.value)}
                  style={{
                    width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px',
                    fontSize: '14px', outline: 'none', boxSizing: 'border-box'
                  }}
                />
                <textarea
                  placeholder="Milestone description"
                  value={milestone.description}
                  onChange={(e) => handleMilestoneChange(index, 'description', e.target.value)}
                  rows="2"
                  style={{
                    width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px',
                    fontSize: '14px', outline: 'none', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box'
                  }}
                />
                <input
                  type="date"
                  value={milestone.targetDate}
                  onChange={(e) => handleMilestoneChange(index, 'targetDate', e.target.value)}
                  style={{
                    width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px',
                    fontSize: '14px', outline: 'none', boxSizing: 'border-box'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      default: return renderStep1();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '24px'
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '48px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          border: '1px solid rgba(255,255,255,0.8)'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '40px'
          }}>
            <h1 style={{
              fontSize: '32px',
              fontWeight: '700',
              color: '#0f172a',
              margin: '0 0 12px 0',
              letterSpacing: '-0.025em'
            }}>Create Blue Carbon Project</h1>
            <p style={{
              color: '#64748b',
              fontSize: '16px',
              margin: '0'
            }}>Submit comprehensive project details for NCCR verification and carbon credit issuance</p>
          </div>

          {renderStepIndicator()}

          <form onSubmit={handleSubmit}>
            {renderCurrentStep()}

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '40px',
              paddingTop: '32px',
              borderTop: '1px solid #e5e7eb'
            }}>
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                style={{
                  background: currentStep === 1 ? '#f3f4f6' : '#e5e7eb',
                  color: currentStep === 1 ? '#9ca3af' : '#374151',
                  border: 'none',
                  padding: '14px 24px',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '500',
                  cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                Previous
              </button>

              <div style={{
                fontSize: '14px',
                color: '#64748b',
                fontWeight: '500'
              }}>
                Step {currentStep} of 4
              </div>

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  style={{
                    background: 'linear-gradient(135deg, #059669, #047857)',
                    color: 'white',
                    border: 'none',
                    padding: '14px 24px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(5,150,105,0.3)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 8px 20px rgba(5,150,105,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(5,150,105,0.3)';
                  }}
                >
                  Next Step
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    background: loading ? '#9ca3af' : 'linear-gradient(135deg, #059669, #047857)',
                    color: 'white',
                    border: 'none',
                    padding: '14px 32px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    boxShadow: loading ? 'none' : '0 4px 12px rgba(5,150,105,0.3)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(-1px)';
                      e.target.style.boxShadow = '0 8px 20px rgba(5,150,105,0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 12px rgba(5,150,105,0.3)';
                    }
                  }}
                >
                  {loading ? 'Submitting Project...' : 'Submit for Verification'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateProject;