import React, { useEffect } from 'react';
import { Users, Code, Database, Palette, Zap } from 'lucide-react';

const Team = ({ setLoading }) => {
  useEffect(() => {
    setLoading(false);
  }, [setLoading]);

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <Users size={64} color="#4f46e5" style={{ marginBottom: '16px' }} />
          <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>Project Team</h1>
          <p style={{ fontSize: '20px', color: 'rgba(255, 255, 255, 0.8)', maxWidth: '600px', margin: '0 auto' }}>
            Meet the talented developers behind ScholarSync and the technologies that power this platform
          </p>
        </div>

        {/* Technologies Section */}
        <div className="card" style={{ marginBottom: '40px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <Code size={48} color="#4f46e5" style={{ marginBottom: '16px' }} />
            <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Technologies Used</h2>
          </div>

          <div className="grid grid-3" style={{ gap: '24px', marginBottom: '32px' }}>
            <div style={{ textAlign: 'center' }}>
              <Palette size={32} color="#06b6d4" style={{ marginBottom: '12px' }} />
              <h3 style={{ marginBottom: '12px' }}>Frontend</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['React 18', 'React Router', 'Chart.js', 'Lucide React', 'React Hot Toast'].map((tech, index) => (
                  <span key={index} style={{
                    background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                    color: 'white',
                    padding: '6px 12px',
                    borderRadius: '16px',
                    fontSize: '14px'
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <Database size={32} color="#10b981" style={{ marginBottom: '12px' }} />
              <h3 style={{ marginBottom: '12px' }}>Backend</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['Java Servlets', 'JDBC', 'MySQL Database', 'Apache Tomcat'].map((tech, index) => (
                  <span key={index} style={{
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    color: 'white',
                    padding: '6px 12px',
                    borderRadius: '16px',
                    fontSize: '14px'
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <Zap size={32} color="#f59e0b" style={{ marginBottom: '12px' }} />
              <h3 style={{ marginBottom: '12px' }}>Core Technologies</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['HTML5', 'CSS3', 'JavaScript ES6', 'JSON', 'REST APIs'].map((tech, index) => (
                  <span key={index} style={{
                    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                    color: 'white',
                    padding: '6px 12px',
                    borderRadius: '16px',
                    fontSize: '14px'
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team Members Section */}
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <Users size={48} color="#4f46e5" style={{ marginBottom: '16px' }} />
            <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Development Team</h2>
            <p style={{ color: '#6b7280' }}>The brilliant minds who brought ScholarSync to life</p>
          </div>

          <div className="grid grid-2" style={{ gap: '24px' }}>
            {[
              { id: 'RA2411003011966', name: 'HARISH KUMAR' },
              { id: 'RA2411003011967', name: 'KRITHICK S' },
              { id: 'RA2411003012008', name: 'HARIDHEEP V' },
              { id: 'RA2411003012026', name: 'SRUSHTITHA M' },
              { id: 'RA2411003011965', name: 'THIYAGARAJAN GOPALAKRISHNAN' }
            ].map((member, index) => (
              <div key={index} style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-4px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: 'white'
                }}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '600',
                  marginBottom: '8px'
                }}>
                  {member.name}
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontFamily: 'monospace'
                }}>
                  {member.id}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Project Info */}
        <div className="card" style={{ marginTop: '40px', textAlign: 'center' }}>
          <h3 style={{ marginBottom: '16px' }}>About ScholarSync</h3>
          <p style={{ color: '#6b7280', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto' }}>
            ScholarSync is an AI-powered scholarship finder designed specifically for Indian students. 
            Built with modern web technologies, it provides personalized scholarship recommendations, 
            college-specific searches, analytics, resume building, and an intelligent chatbot to help 
            students discover and apply for educational opportunities across India.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Team;