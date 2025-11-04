import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';

const ScholarshipMap = ({ setLoading }) => {
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    setLoading(false);
  }, [setLoading]);

  const scholarshipCenters = [
    {
      id: 1,
      name: 'National Scholarship Portal Office',
      type: 'Government Center',
      location: 'New Delhi',
      coordinates: { lat: 28.6139, lng: 77.2090 },
      address: 'Shastri Bhawan, Dr. Rajendra Prasad Road, New Delhi - 110001',
      phone: '+91-11-2338-4471',
      email: 'helpdesk@nsp.gov.in',
      hours: '9:00 AM - 6:00 PM (Mon-Fri)',
      services: ['Post-Matric Scholarships', 'Merit-cum-Means Scholarships', 'Minority Scholarships'],
      website: 'https://scholarships.gov.in'
    },
    {
      id: 2,
      name: 'INSPIRE Fellowship Office',
      type: 'Research Center',
      location: 'Bangalore',
      coordinates: { lat: 12.9716, lng: 77.5946 },
      address: 'Technology Bhavan, New Mehrauli Road, Bangalore - 560016',
      phone: '+91-80-2656-7893',
      email: 'inspire@dst.gov.in',
      hours: '9:30 AM - 5:30 PM (Mon-Fri)',
      services: ['INSPIRE Scholarships', 'Research Fellowships', 'Science Internships'],
      website: 'https://online-inspire.gov.in'
    },
    {
      id: 3,
      name: 'Tata Scholarship Center',
      type: 'Private Foundation',
      location: 'Mumbai',
      coordinates: { lat: 19.0760, lng: 72.8777 },
      address: 'Bombay House, 24 Homi Mody Street, Mumbai - 400001',
      phone: '+91-22-6665-8282',
      email: 'scholarships@tata.com',
      hours: '10:00 AM - 5:00 PM (Mon-Fri)',
      services: ['International Scholarships', 'Cornell University Program', 'Merit Awards'],
      website: 'https://www.tatatrusts.org'
    },
    {
      id: 4,
      name: 'AICTE Scholarship Division',
      type: 'Technical Education',
      location: 'Chennai',
      coordinates: { lat: 13.0827, lng: 80.2707 },
      address: 'AICTE Southern Regional Office, Taramani, Chennai - 600113',
      phone: '+91-44-2254-2305',
      email: 'sro@aicte-india.org',
      hours: '9:00 AM - 5:00 PM (Mon-Fri)',
      services: ['Technical Education Scholarships', 'Engineering Grants', 'Skill Development'],
      website: 'https://www.aicte-india.org'
    },
    {
      id: 5,
      name: 'UGC Scholarship Office',
      type: 'University Grants',
      location: 'Kolkata',
      coordinates: { lat: 22.5726, lng: 88.3639 },
      address: 'UGC Eastern Regional Office, Salt Lake City, Kolkata - 700091',
      phone: '+91-33-2334-7748',
      email: 'ero@ugc.ac.in',
      hours: '10:00 AM - 5:00 PM (Mon-Fri)',
      services: ['University Scholarships', 'Research Grants', 'Faculty Fellowships'],
      website: 'https://www.ugc.ac.in'
    },
    {
      id: 6,
      name: 'Reliance Foundation Center',
      type: 'Corporate CSR',
      location: 'Ahmedabad',
      coordinates: { lat: 23.0225, lng: 72.5714 },
      address: 'Reliance Corporate Park, Ghansoli, Ahmedabad - 380015',
      phone: '+91-79-2970-0000',
      email: 'scholarships@ril.com',
      hours: '9:30 AM - 6:00 PM (Mon-Sat)',
      services: ['Need-based Scholarships', 'Rural Education Support', 'Skill Training'],
      website: 'https://www.reliancefoundation.org'
    },
    {
      id: 7,
      name: 'Dr. Priya Sharma - Education Counsellor',
      type: 'Career Counsellor',
      location: 'Pune',
      coordinates: { lat: 18.5204, lng: 73.8567 },
      address: 'Career Guidance Center, FC Road, Pune - 411005',
      phone: '+91-20-2567-8901',
      email: 'priya.sharma@careerguidance.in',
      hours: '10:00 AM - 7:00 PM (Mon-Sat)',
      services: ['Scholarship Counselling', 'Career Planning', 'Application Assistance', 'Interview Preparation'],
      website: 'https://www.careerguidance.in',
      specialization: 'Engineering & Medical Scholarships',
      experience: '12 years'
    },
    {
      id: 8,
      name: 'Prof. Rajesh Kumar - Academic Advisor',
      type: 'Academic Counsellor',
      location: 'Hyderabad',
      coordinates: { lat: 17.3850, lng: 78.4867 },
      address: 'Education Hub, Banjara Hills, Hyderabad - 500034',
      phone: '+91-40-4567-2345',
      email: 'rajesh.kumar@eduhub.org',
      hours: '9:00 AM - 6:00 PM (Mon-Fri)',
      services: ['Study Abroad Counselling', 'Scholarship Guidance', 'University Selection', 'Visa Assistance'],
      website: 'https://www.eduhub.org',
      specialization: 'International Scholarships & Study Abroad',
      experience: '15 years'
    },
    {
      id: 9,
      name: 'Scholarship Counselling Center',
      type: 'Counselling Center',
      location: 'Jaipur',
      coordinates: { lat: 26.9124, lng: 75.7873 },
      address: 'Student Support Center, MI Road, Jaipur - 302001',
      phone: '+91-141-234-5678',
      email: 'info@scholarshipcenter.raj.gov.in',
      hours: '9:30 AM - 5:30 PM (Mon-Fri)',
      services: ['Free Counselling', 'Document Verification', 'Application Support', 'Financial Planning'],
      website: 'https://scholarships.rajasthan.gov.in',
      specialization: 'State & Central Government Scholarships',
      counsellors: ['Dr. Meera Agarwal', 'Mr. Suresh Gupta', 'Ms. Kavita Sharma']
    },
    {
      id: 10,
      name: 'Future Scholars Counselling',
      type: 'Private Counselling',
      location: 'Kochi',
      coordinates: { lat: 9.9312, lng: 76.2673 },
      address: 'Marine Drive, Ernakulam, Kochi - 682031',
      phone: '+91-484-567-8901',
      email: 'contact@futurescholars.kerala.in',
      hours: '10:00 AM - 8:00 PM (Mon-Sun)',
      services: ['Personalized Counselling', 'Scholarship Matching', 'Essay Writing Help', 'Mock Interviews'],
      website: 'https://www.futurescholars.kerala.in',
      specialization: 'Arts, Science & Commerce Scholarships',
      successRate: '85% scholarship success rate'
    }
  ];

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <MapPin size={64} color="#dc2626" style={{ marginBottom: '16px' }} />
          <h1 style={{ fontSize: '36px', marginBottom: '16px' }}>
            Scholarship Centers Map
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.8)', maxWidth: '600px', margin: '0 auto' }}>
            Discover scholarship offices, centers, and support locations across India
          </p>
        </div>

        <div className="grid grid-2" style={{ gap: '32px' }}>
          {/* Google Maps */}
          <div className="card" style={{ height: '600px' }}>
            <h3 style={{ marginBottom: '20px' }}>Interactive Map</h3>
            <div style={{
              width: '100%',
              height: '520px',
              background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
              borderRadius: '12px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* India Map with Markers */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '400px',
                height: '500px',
                backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 400 500\'%3E%3Cpath d=\'M100 50 L300 50 L350 100 L380 200 L350 350 L300 450 L200 480 L100 450 L50 350 L20 200 L50 100 Z\' fill=\'rgba(255,255,255,0.2)\' stroke=\'rgba(255,255,255,0.5)\' stroke-width=\'2\' /%3E%3C/svg%3E")',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center'
              }}>
                {/* Scholarship Centers - Red Markers */}
                {scholarshipCenters.slice(0, 6).map((center, index) => (
                  <div
                    key={center.id}
                    onClick={() => setSelectedLocation(center)}
                    style={{
                      position: 'absolute',
                      width: '20px',
                      height: '20px',
                      background: selectedLocation?.id === center.id ? '#dc2626' : '#ef4444',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      border: '3px solid white',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                      left: `${80 + (index % 3) * 80}px`,
                      top: `${80 + Math.floor(index / 3) * 120}px`,
                      transition: 'all 0.3s ease',
                      animation: 'pulse 2s infinite',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: 'bold',
                      color: 'white'
                    }}
                  >
                    S
                  </div>
                ))}
                
                {/* Counselling Centers - Blue Markers */}
                {scholarshipCenters.slice(6).map((center, index) => (
                  <div
                    key={center.id}
                    onClick={() => setSelectedLocation(center)}
                    style={{
                      position: 'absolute',
                      width: '20px',
                      height: '20px',
                      background: selectedLocation?.id === center.id ? '#1d4ed8' : '#3b82f6',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      border: '3px solid white',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                      left: `${120 + (index % 2) * 160}px`,
                      top: `${320 + Math.floor(index / 2) * 80}px`,
                      transition: 'all 0.3s ease',
                      animation: 'pulse 2s infinite',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: 'bold',
                      color: 'white'
                    }}
                  >
                    C
                  </div>
                ))}
              </div>

              {/* Map Legend */}
              <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                background: 'rgba(0, 0, 0, 0.8)',
                padding: '12px',
                borderRadius: '8px',
                color: 'white',
                fontSize: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <div style={{ width: '12px', height: '12px', background: '#ef4444', borderRadius: '50%' }}></div>
                  <span>Scholarship Centers (S)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', background: '#3b82f6', borderRadius: '50%' }}></div>
                  <span>Counselling Centers (C)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Center Details */}
          <div className="card" style={{ height: '600px', overflow: 'auto' }}>
            <h3 style={{ marginBottom: '20px' }}>
              {selectedLocation ? 'Center Details' : 'Select a Location'}
            </h3>
            
            {selectedLocation ? (
              <div>
                <div style={{
                  background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                  color: 'white',
                  padding: '16px',
                  borderRadius: '12px',
                  marginBottom: '20px'
                }}>
                  <h4 style={{ margin: '0 0 8px', fontSize: '20px' }}>
                    {selectedLocation.name}
                  </h4>
                  <span style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    padding: '4px 12px',
                    borderRadius: '16px',
                    fontSize: '12px'
                  }}>
                    {selectedLocation.type}
                  </span>
                </div>

                <div style={{ display: 'grid', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                    <MapPin size={20} color="#6b7280" />
                    <div>
                      <strong>Address:</strong><br />
                      <span style={{ color: '#6b7280' }}>{selectedLocation.address}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Phone size={20} color="#6b7280" />
                    <div>
                      <strong>Phone:</strong> {selectedLocation.phone}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Mail size={20} color="#6b7280" />
                    <div>
                      <strong>Email:</strong> {selectedLocation.email}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Clock size={20} color="#6b7280" />
                    <div>
                      <strong>Hours:</strong> {selectedLocation.hours}
                    </div>
                  </div>

                  {selectedLocation.specialization && (
                    <div>
                      <strong>Specialization:</strong><br />
                      <span style={{ color: '#6b7280' }}>{selectedLocation.specialization}</span>
                    </div>
                  )}

                  {selectedLocation.experience && (
                    <div>
                      <strong>Experience:</strong> {selectedLocation.experience}
                    </div>
                  )}

                  {selectedLocation.counsellors && (
                    <div>
                      <strong>Available Counsellors:</strong><br />
                      {selectedLocation.counsellors.map((counsellor, index) => (
                        <span key={index} style={{
                          display: 'block',
                          color: '#6b7280',
                          marginLeft: '8px'
                        }}>
                          • {counsellor}
                        </span>
                      ))}
                    </div>
                  )}

                  {selectedLocation.successRate && (
                    <div style={{
                      background: 'rgba(16, 185, 129, 0.1)',
                      color: '#10b981',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontWeight: '600'
                    }}>
                      ✓ {selectedLocation.successRate}
                    </div>
                  )}

                  <div>
                    <strong style={{ display: 'block', marginBottom: '8px' }}>Services Offered:</strong>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {selectedLocation.services.map((service, index) => (
                        <span key={index} style={{
                          background: 'rgba(79, 70, 229, 0.1)',
                          color: '#4f46e5',
                          padding: '4px 12px',
                          borderRadius: '16px',
                          fontSize: '14px',
                          width: 'fit-content'
                        }}>
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={selectedLocation.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      justifyContent: 'center',
                      textDecoration: 'none',
                      marginTop: '16px'
                    }}
                  >
                    Visit Website <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <MapPin size={48} color="#6b7280" style={{ marginBottom: '16px' }} />
                <p style={{ color: '#6b7280' }}>
                  Click on any point on the map to view scholarship center details, 
                  contact information, and available services.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Centers List */}
        <div className="card" style={{ marginTop: '32px' }}>
          <h3 style={{ marginBottom: '20px' }}>All Scholarship Centers</h3>
          <div className="grid grid-3" style={{ gap: '16px' }}>
            {scholarshipCenters.map((center) => (
              <div
                key={center.id}
                onClick={() => setSelectedLocation(center)}
                style={{
                  background: selectedLocation?.id === center.id ? 'rgba(220, 38, 38, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                  border: selectedLocation?.id === center.id ? '2px solid #dc2626' : '1px solid rgba(255, 255, 255, 0.1)',
                  padding: '16px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  if (selectedLocation?.id !== center.id) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedLocation?.id !== center.id) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                  }
                }}
              >
                <h4 style={{ margin: '0 0 8px', fontSize: '16px' }}>{center.name}</h4>
                <p style={{ margin: '0 0 8px', color: '#6b7280', fontSize: '14px' }}>
                  {center.location}
                </p>
                <span style={{
                  background: '#4f46e5',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}>
                  {center.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
};

export default ScholarshipMap;