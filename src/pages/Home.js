import React from 'react';
import { Link } from 'react-router-dom';
import { Search, TrendingUp, FileText, MessageCircle, GraduationCap, BarChart3, Target, Building2, MapPin } from 'lucide-react';
import ImageCarousel from '../components/ImageCarousel';

const Home = ({ setLoading }) => {
  const features = [
    {
      icon: Search,
      title: 'AI-Powered Search',
      description: 'Find Indian scholarships using advanced AI matching',
      link: '/search',
      color: '#4f46e5'
    },
    {
      icon: GraduationCap,
      title: 'College Scholarships',
      description: 'Search scholarships by specific colleges and universities',
      link: '/colleges',
      color: '#8b5cf6'
    },
    {
      icon: Target,
      title: 'Interest Quiz',
      description: 'Take a quiz to discover scholarships matching your profile',
      link: '/quiz',
      color: '#ef4444'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Stats',
      description: 'Download detailed reports and CSV files',
      link: '/analytics',
      color: '#06b6d4'
    },
    {
      icon: FileText,
      title: 'Resume Builder',
      description: 'Create scholarship-optimized resumes',
      link: '/resume',
      color: '#10b981'
    },
    {
      icon: MessageCircle,
      title: 'AI Chatbot',
      description: 'Get personalized scholarship recommendations',
      link: '/chatbot',
      color: '#f59e0b'
    },
    {
      icon: Building2,
      title: 'Organization Portal',
      description: 'For organizations to add and manage scholarships',
      link: '/organization',
      color: '#1e40af'
    },
    {
      icon: MapPin,
      title: 'Scholarship Map',
      description: 'Explore scholarship centers and offices on interactive map',
      link: '/map',
      color: '#dc2626'
    }
  ];

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        {/* Image Carousel */}
        <ImageCarousel />

        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '16px'
          }}>
            Find Your Perfect Scholarship
          </h1>
          <p style={{
            fontSize: '20px',
            color: 'rgba(255, 255, 255, 0.8)',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            AI-powered Indian scholarship finder with real scholarships, college search, analytics, and personalized recommendations
          </p>
        </div>

        <div className="grid grid-2" style={{ gap: '32px' }}>
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              onClick={() => setLoading(true)}
              style={{
                textDecoration: 'none',
                color: 'inherit'
              }}
            >
              <div className="card" style={{
                textAlign: 'center',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-8px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: `linear-gradient(135deg, ${feature.color}, ${feature.color}aa)`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px'
                }}>
                  <feature.icon size={40} color="white" />
                </div>
                <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>
                  {feature.title}
                </h3>
                <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Project Team Link */}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link
            to="/team"
            onClick={() => setLoading(true)}
            className="btn btn-primary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none'
            }}
          >
            View Project Team & Technologies
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;