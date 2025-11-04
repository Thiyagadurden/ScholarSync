import React, { useState, useEffect } from 'react';
import { Download, User, Mail, Phone, MapPin, GraduationCap, Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';

const Resume = ({ setLoading }) => {
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      location: '',
      summary: ''
    },
    education: [{
      institution: '',
      degree: '',
      gpa: '',
      year: '',
      achievements: ''
    }],
    experience: [{
      company: '',
      position: '',
      duration: '',
      description: ''
    }],
    skills: '',
    awards: '',
    activities: ''
  });

  useEffect(() => {
    setLoading(false);
  }, [setLoading]);

  const handleInputChange = (section, field, value, index = null) => {
    setResumeData(prev => {
      if (index !== null) {
        const newData = { ...prev };
        newData[section][index][field] = value;
        return newData;
      } else if (section === 'personalInfo') {
        return {
          ...prev,
          personalInfo: { ...prev.personalInfo, [field]: value }
        };
      } else {
        return { ...prev, [field]: value };
      }
    });
  };

  const addSection = (section) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], section === 'education' 
        ? { institution: '', degree: '', gpa: '', year: '', achievements: '' }
        : { company: '', position: '', duration: '', description: '' }
      ]
    }));
  };

  const generatePDF = () => {
    const resumeHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
          .header { text-align: center; border-bottom: 2px solid #4f46e5; padding-bottom: 20px; margin-bottom: 30px; }
          .name { font-size: 28px; font-weight: bold; color: #4f46e5; margin-bottom: 10px; }
          .contact { color: #666; }
          .section { margin-bottom: 25px; }
          .section-title { font-size: 18px; font-weight: bold; color: #4f46e5; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 15px; }
          .item { margin-bottom: 15px; }
          .item-title { font-weight: bold; }
          .item-subtitle { color: #666; font-style: italic; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="name">${resumeData.personalInfo.name}</div>
          <div class="contact">
            ${resumeData.personalInfo.email} | ${resumeData.personalInfo.phone} | ${resumeData.personalInfo.location}
          </div>
        </div>
        
        ${resumeData.personalInfo.summary ? `
        <div class="section">
          <div class="section-title">Professional Summary</div>
          <p>${resumeData.personalInfo.summary}</p>
        </div>
        ` : ''}
        
        <div class="section">
          <div class="section-title">Education</div>
          ${resumeData.education.map(edu => `
            <div class="item">
              <div class="item-title">${edu.degree} - ${edu.institution}</div>
              <div class="item-subtitle">GPA: ${edu.gpa} | ${edu.year}</div>
              ${edu.achievements ? `<p>${edu.achievements}</p>` : ''}
            </div>
          `).join('')}
        </div>
        
        <div class="section">
          <div class="section-title">Experience</div>
          ${resumeData.experience.map(exp => `
            <div class="item">
              <div class="item-title">${exp.position} - ${exp.company}</div>
              <div class="item-subtitle">${exp.duration}</div>
              ${exp.description ? `<p>${exp.description}</p>` : ''}
            </div>
          `).join('')}
        </div>
        
        ${resumeData.skills ? `
        <div class="section">
          <div class="section-title">Skills</div>
          <p>${resumeData.skills}</p>
        </div>
        ` : ''}
        
        ${resumeData.awards ? `
        <div class="section">
          <div class="section-title">Awards & Honors</div>
          <p>${resumeData.awards}</p>
        </div>
        ` : ''}
        
        ${resumeData.activities ? `
        <div class="section">
          <div class="section-title">Activities & Leadership</div>
          <p>${resumeData.activities}</p>
        </div>
        ` : ''}
      </body>
      </html>
    `;

    const blob = new Blob([resumeHTML], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resumeData.personalInfo.name || 'resume'}.html`;
    a.click();
    toast.success('Resume downloaded successfully!');
  };

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '36px' }}>Resume Builder</h1>
          <button className="btn btn-primary" onClick={generatePDF}>
            <Download size={16} style={{ marginRight: '8px' }} />
            Download Resume
          </button>
        </div>

        <div className="grid grid-2" style={{ gap: '32px' }}>
          {/* Form */}
          <div>
            {/* Personal Information */}
            <div className="card" style={{ marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={20} />
                Personal Information
              </h3>
              <div style={{ display: 'grid', gap: '16px' }}>
                <input
                  className="input"
                  placeholder="Full Name"
                  value={resumeData.personalInfo.name}
                  onChange={(e) => handleInputChange('personalInfo', 'name', e.target.value)}
                />
                <input
                  className="input"
                  placeholder="Email"
                  type="email"
                  value={resumeData.personalInfo.email}
                  onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                />
                <input
                  className="input"
                  placeholder="Phone"
                  value={resumeData.personalInfo.phone}
                  onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                />
                <input
                  className="input"
                  placeholder="Location"
                  value={resumeData.personalInfo.location}
                  onChange={(e) => handleInputChange('personalInfo', 'location', e.target.value)}
                />
                <textarea
                  className="input"
                  placeholder="Professional Summary"
                  rows="3"
                  value={resumeData.personalInfo.summary}
                  onChange={(e) => handleInputChange('personalInfo', 'summary', e.target.value)}
                />
              </div>
            </div>

            {/* Education */}
            <div className="card" style={{ marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <GraduationCap size={20} />
                Education
              </h3>
              {resumeData.education.map((edu, index) => (
                <div key={index} style={{ marginBottom: '16px', padding: '16px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    <input
                      className="input"
                      placeholder="Institution"
                      value={edu.institution}
                      onChange={(e) => handleInputChange('education', 'institution', e.target.value, index)}
                    />
                    <input
                      className="input"
                      placeholder="Degree"
                      value={edu.degree}
                      onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)}
                    />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <input
                        className="input"
                        placeholder="GPA"
                        value={edu.gpa}
                        onChange={(e) => handleInputChange('education', 'gpa', e.target.value, index)}
                      />
                      <input
                        className="input"
                        placeholder="Year"
                        value={edu.year}
                        onChange={(e) => handleInputChange('education', 'year', e.target.value, index)}
                      />
                    </div>
                    <textarea
                      className="input"
                      placeholder="Achievements"
                      rows="2"
                      value={edu.achievements}
                      onChange={(e) => handleInputChange('education', 'achievements', e.target.value, index)}
                    />
                  </div>
                </div>
              ))}
              <button 
                className="btn btn-primary" 
                onClick={() => addSection('education')}
                style={{ width: '100%' }}
              >
                Add Education
              </button>
            </div>

            {/* Experience */}
            <div className="card" style={{ marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Briefcase size={20} />
                Experience
              </h3>
              {resumeData.experience.map((exp, index) => (
                <div key={index} style={{ marginBottom: '16px', padding: '16px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    <input
                      className="input"
                      placeholder="Company"
                      value={exp.company}
                      onChange={(e) => handleInputChange('experience', 'company', e.target.value, index)}
                    />
                    <input
                      className="input"
                      placeholder="Position"
                      value={exp.position}
                      onChange={(e) => handleInputChange('experience', 'position', e.target.value, index)}
                    />
                    <input
                      className="input"
                      placeholder="Duration"
                      value={exp.duration}
                      onChange={(e) => handleInputChange('experience', 'duration', e.target.value, index)}
                    />
                    <textarea
                      className="input"
                      placeholder="Description"
                      rows="3"
                      value={exp.description}
                      onChange={(e) => handleInputChange('experience', 'description', e.target.value, index)}
                    />
                  </div>
                </div>
              ))}
              <button 
                className="btn btn-primary" 
                onClick={() => addSection('experience')}
                style={{ width: '100%' }}
              >
                Add Experience
              </button>
            </div>

            {/* Additional Sections */}
            <div className="card">
              <div style={{ display: 'grid', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Skills
                  </label>
                  <textarea
                    className="input"
                    placeholder="List your skills separated by commas"
                    rows="2"
                    value={resumeData.skills}
                    onChange={(e) => handleInputChange(null, 'skills', e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Awards & Honors
                  </label>
                  <textarea
                    className="input"
                    placeholder="List your awards and honors"
                    rows="2"
                    value={resumeData.awards}
                    onChange={(e) => handleInputChange(null, 'awards', e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Activities & Leadership
                  </label>
                  <textarea
                    className="input"
                    placeholder="Extracurricular activities and leadership roles"
                    rows="2"
                    value={resumeData.activities}
                    onChange={(e) => handleInputChange(null, 'activities', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Preview */}
          <div>
            <div className="card" style={{ position: 'sticky', top: '100px' }}>
              <h3 style={{ marginBottom: '20px' }}>Resume Preview</h3>
              <div style={{ 
                border: '1px solid #e5e7eb', 
                borderRadius: '8px', 
                padding: '24px', 
                backgroundColor: '#fafafa',
                minHeight: '600px'
              }}>
                {resumeData.personalInfo.name && (
                  <div style={{ textAlign: 'center', marginBottom: '24px', borderBottom: '2px solid #4f46e5', paddingBottom: '16px' }}>
                    <h2 style={{ color: '#4f46e5', marginBottom: '8px' }}>
                      {resumeData.personalInfo.name}
                    </h2>
                    <div style={{ color: '#666', fontSize: '14px' }}>
                      {resumeData.personalInfo.email} | {resumeData.personalInfo.phone} | {resumeData.personalInfo.location}
                    </div>
                  </div>
                )}
                
                {resumeData.personalInfo.summary && (
                  <div style={{ marginBottom: '20px' }}>
                    <h4 style={{ color: '#4f46e5', borderBottom: '1px solid #ddd', paddingBottom: '4px' }}>
                      Professional Summary
                    </h4>
                    <p style={{ fontSize: '14px', lineHeight: '1.5' }}>
                      {resumeData.personalInfo.summary}
                    </p>
                  </div>
                )}
                
                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ color: '#4f46e5', borderBottom: '1px solid #ddd', paddingBottom: '4px' }}>
                    Education
                  </h4>
                  {resumeData.education.map((edu, index) => (
                    <div key={index} style={{ marginBottom: '12px', fontSize: '14px' }}>
                      <div style={{ fontWeight: 'bold' }}>
                        {edu.degree} - {edu.institution}
                      </div>
                      <div style={{ color: '#666', fontStyle: 'italic' }}>
                        GPA: {edu.gpa} | {edu.year}
                      </div>
                      {edu.achievements && <p>{edu.achievements}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;