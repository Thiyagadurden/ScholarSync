import React, { useState, useEffect } from 'react';
import { Building2, Plus, Save, Eye, Edit, Trash2, Users, Award } from 'lucide-react';
import toast from 'react-hot-toast';

const OrganizationPortal = ({ setLoading }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [scholarships, setScholarships] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    provider: '',
    category: '',
    eligibility: '',
    gpaRequired: '',
    incomeLimit: '',
    state: '',
    amount: '',
    deadline: '',
    description: '',
    applicationLink: '',
    documentsRequired: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    setLoading(false);
    // Load existing scholarships
    const savedScholarships = JSON.parse(localStorage.getItem('orgScholarships') || '[]');
    setScholarships(savedScholarships);
  }, [setLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const newScholarship = {
        id: editingId || Date.now(),
        ...formData,
        createdAt: new Date().toISOString(),
        status: 'Active'
      };

      let updatedScholarships;
      if (editingId) {
        updatedScholarships = scholarships.map(s => s.id === editingId ? newScholarship : s);
        toast.success('Scholarship updated successfully!');
      } else {
        updatedScholarships = [...scholarships, newScholarship];
        toast.success('Scholarship added successfully!');
      }

      setScholarships(updatedScholarships);
      localStorage.setItem('orgScholarships', JSON.stringify(updatedScholarships));
      
      setFormData({
        title: '', provider: '', category: '', eligibility: '', gpaRequired: '',
        incomeLimit: '', state: '', amount: '', deadline: '', description: '',
        applicationLink: '', documentsRequired: ''
      });
      setEditingId(null);
      setActiveTab('manage');
      setLoading(false);
    }, 1500);
  };

  const handleEdit = (scholarship) => {
    setFormData(scholarship);
    setEditingId(scholarship.id);
    setActiveTab('add');
  };

  const handleDelete = (id) => {
    const updatedScholarships = scholarships.filter(s => s.id !== id);
    setScholarships(updatedScholarships);
    localStorage.setItem('orgScholarships', JSON.stringify(updatedScholarships));
    toast.success('Scholarship deleted successfully!');
  };

  const orgStyles = {
    background: 'linear-gradient(135deg, #1e3a8a 0%, #3730a3 100%)',
    cardBg: 'rgba(30, 58, 138, 0.1)',
    primary: '#1e40af',
    secondary: '#3b82f6',
    accent: '#60a5fa'
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: orgStyles.background,
      color: 'white'
    }}>
      {/* Header */}
      <div style={{ 
        background: 'rgba(30, 58, 138, 0.9)',
        backdropFilter: 'blur(10px)',
        padding: '20px 0',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Building2 size={32} color="#60a5fa" />
            <div>
              <h1 style={{ fontSize: '28px', margin: 0 }}>Organization Portal</h1>
              <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                Manage and publish scholarships for students
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 20px' }}>
        {/* Navigation Tabs */}
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          marginBottom: '32px',
          background: 'rgba(255, 255, 255, 0.1)',
          padding: '8px',
          borderRadius: '12px'
        }}>
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Award },
            { id: 'add', label: 'Add Scholarship', icon: Plus },
            { id: 'manage', label: 'Manage', icon: Edit }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '12px 20px',
                border: 'none',
                borderRadius: '8px',
                background: activeTab === tab.id ? orgStyles.primary : 'transparent',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s ease'
              }}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            <div className="grid grid-3" style={{ gap: '24px', marginBottom: '32px' }}>
              <div style={{
                background: orgStyles.cardBg,
                backdropFilter: 'blur(10px)',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center'
              }}>
                <Award size={32} color={orgStyles.accent} style={{ marginBottom: '12px' }} />
                <h3 style={{ fontSize: '24px', margin: '0 0 8px' }}>{scholarships.length}</h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>Total Scholarships</p>
              </div>
              
              <div style={{
                background: orgStyles.cardBg,
                backdropFilter: 'blur(10px)',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center'
              }}>
                <Users size={32} color={orgStyles.accent} style={{ marginBottom: '12px' }} />
                <h3 style={{ fontSize: '24px', margin: '0 0 8px' }}>
                  ₹{scholarships.reduce((sum, s) => sum + (parseInt(s.amount) || 0), 0).toLocaleString()}
                </h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>Total Value</p>
              </div>
              
              <div style={{
                background: orgStyles.cardBg,
                backdropFilter: 'blur(10px)',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center'
              }}>
                <Eye size={32} color={orgStyles.accent} style={{ marginBottom: '12px' }} />
                <h3 style={{ fontSize: '24px', margin: '0 0 8px' }}>
                  {scholarships.filter(s => s.status === 'Active').length}
                </h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: 0 }}>Active Scholarships</p>
              </div>
            </div>

            <div style={{
              background: orgStyles.cardBg,
              backdropFilter: 'blur(10px)',
              padding: '24px',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h3 style={{ marginBottom: '20px' }}>Recent Scholarships</h3>
              {scholarships.slice(0, 3).map(scholarship => (
                <div key={scholarship.id} style={{
                  padding: '16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '8px',
                  marginBottom: '12px'
                }}>
                  <h4 style={{ margin: '0 0 8px' }}>{scholarship.title}</h4>
                  <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                    Amount: ₹{parseInt(scholarship.amount).toLocaleString()} | Deadline: {scholarship.deadline}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Scholarship Tab */}
        {activeTab === 'add' && (
          <div style={{
            background: orgStyles.cardBg,
            backdropFilter: 'blur(10px)',
            padding: '32px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <h2 style={{ marginBottom: '24px' }}>
              {editingId ? 'Edit Scholarship' : 'Add New Scholarship'}
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-2" style={{ gap: '20px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Scholarship Title *
                  </label>
                  <input
                    className="input"
                    placeholder="e.g., Merit Scholarship 2024"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }}
                    required
                  />
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Organization Name *
                  </label>
                  <input
                    className="input"
                    placeholder="Your organization name"
                    value={formData.provider}
                    onChange={(e) => setFormData({...formData, provider: e.target.value})}
                    style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Category *
                  </label>
                  <select
                    className="input"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="STEM">STEM</option>
                    <option value="Arts">Arts</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Medicine">Medicine</option>
                    <option value="Engineering">Engineering</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Amount (₹) *
                  </label>
                  <input
                    className="input"
                    type="number"
                    placeholder="50000"
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Deadline *
                  </label>
                  <input
                    className="input"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                    style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    State
                  </label>
                  <select
                    className="input"
                    value={formData.state}
                    onChange={(e) => setFormData({...formData, state: e.target.value})}
                    style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }}
                  >
                    <option value="">All India</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Gujarat">Gujarat</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                  Eligibility Criteria *
                </label>
                <textarea
                  className="input"
                  rows="3"
                  placeholder="Describe eligibility requirements..."
                  value={formData.eligibility}
                  onChange={(e) => setFormData({...formData, eligibility: e.target.value})}
                  style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }}
                  required
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                  Description *
                </label>
                <textarea
                  className="input"
                  rows="4"
                  placeholder="Detailed description of the scholarship..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }}
                  required
                />
              </div>

              <button 
                type="submit" 
                style={{
                  padding: '12px 24px',
                  background: orgStyles.primary,
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: '600'
                }}
              >
                <Save size={16} />
                {editingId ? 'Update Scholarship' : 'Publish Scholarship'}
              </button>
            </form>
          </div>
        )}

        {/* Manage Tab */}
        {activeTab === 'manage' && (
          <div style={{
            background: orgStyles.cardBg,
            backdropFilter: 'blur(10px)',
            padding: '32px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <h2 style={{ marginBottom: '24px' }}>Manage Scholarships</h2>
            
            {scholarships.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <Award size={48} color="rgba(255, 255, 255, 0.5)" style={{ marginBottom: '16px' }} />
                <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                  No scholarships added yet. Click "Add Scholarship" to get started.
                </p>
              </div>
            ) : (
              <div className="grid" style={{ gap: '16px' }}>
                {scholarships.map(scholarship => (
                  <div key={scholarship.id} style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    padding: '20px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                      <div>
                        <h3 style={{ margin: '0 0 8px' }}>{scholarship.title}</h3>
                        <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                          {scholarship.provider} | ₹{parseInt(scholarship.amount).toLocaleString()}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleEdit(scholarship)}
                          style={{
                            padding: '8px',
                            background: orgStyles.secondary,
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            color: 'white'
                          }}
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(scholarship.id)}
                          style={{
                            padding: '8px',
                            background: '#ef4444',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            color: 'white'
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <p style={{ margin: '0 0 12px', color: 'rgba(255, 255, 255, 0.7)', fontSize: '14px' }}>
                      {scholarship.description}
                    </p>
                    <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)' }}>
                      Deadline: {scholarship.deadline} | Category: {scholarship.category}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizationPortal;