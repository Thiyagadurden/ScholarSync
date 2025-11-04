import React, { useState, useEffect } from 'react';
import { ExternalLink, Star, Calendar, MapPin, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

const Search = ({ setLoading }) => {
  const [formData, setFormData] = useState({
    course: '',
    interests: '',
    gpa: '',
    location: ''
  });
  const [results, setResults] = useState([]);

  useEffect(() => {
    setLoading(false);
  }, [setLoading]);

  // Load organization scholarships from localStorage
  const orgScholarships = JSON.parse(localStorage.getItem('orgScholarships') || '[]');
  
  const scholarships = [
    {
      id: 1,
      title: 'Prime Minister Scholarship Scheme',
      provider: 'Ministry of Home Affairs',
      category: 'General',
      amount: 25000,
      deadline: '2024-10-31',
      location: 'All India',
      gpaRequired: 6.0,
      description: 'Financial assistance for children/widows of Central Armed Police Forces personnel',
      link: 'https://scholarships.gov.in/',
      keywords: ['central forces', 'government', 'higher education', 'financial assistance']
    },
    {
      id: 2,
      title: 'INSPIRE Scholarship',
      provider: 'Department of Science & Technology',
      category: 'STEM',
      amount: 80000,
      deadline: '2024-07-31',
      location: 'All India',
      gpaRequired: 6.0,
      description: 'Scholarship for students in natural sciences to pursue research career',
      link: 'https://online-inspire.gov.in/',
      keywords: ['science', 'research', 'natural sciences', 'innovation']
    },
    {
      id: 3,
      title: 'National Scholarship Portal - Post Matric',
      provider: 'Ministry of Social Justice',
      category: 'SC/ST/OBC',
      amount: 15000,
      deadline: '2024-11-30',
      location: 'All India',
      gpaRequired: 5.0,
      description: 'Financial assistance for SC/ST/OBC students pursuing higher education',
      link: 'https://scholarships.gov.in/',
      keywords: ['sc', 'st', 'obc', 'post matric', 'higher education']
    },
    {
      id: 4,
      title: 'Tata Scholarship at Cornell University',
      provider: 'Tata Education and Development Trust',
      category: 'International',
      amount: 2000000,
      deadline: '2024-02-15',
      location: 'All India',
      gpaRequired: 8.5,
      description: 'Full scholarship for Indian students at Cornell University',
      link: 'https://www.tatatrusts.org/',
      keywords: ['international', 'cornell', 'full scholarship', 'usa']
    },
    {
      id: 5,
      title: 'Aditya Birla Scholarship',
      provider: 'Aditya Birla Group',
      category: 'Engineering/Management',
      amount: 175000,
      deadline: '2024-08-31',
      location: 'All India',
      gpaRequired: 8.0,
      description: 'Merit scholarship for students in IITs, IIMs, and premier institutions',
      link: 'https://www.adityabirla.com/scholarships',
      keywords: ['iit', 'iim', 'engineering', 'management', 'merit']
    },
    {
      id: 6,
      title: 'Google India Scholarship',
      provider: 'Google India',
      category: 'Computer Science',
      amount: 100000,
      deadline: '2024-12-01',
      location: 'All India',
      gpaRequired: 7.0,
      description: 'Scholarship for diversity in technology education',
      link: 'https://buildyourfuture.withgoogle.com/scholarships/',
      keywords: ['computer science', 'technology', 'diversity', 'women']
    },
    {
      id: 7,
      title: 'HDFC Bank Parivartan Scholarship',
      provider: 'HDFC Bank',
      category: 'General',
      amount: 75000,
      deadline: '2024-09-15',
      location: 'All India',
      gpaRequired: 6.0,
      description: 'Educational support for underprivileged students',
      link: 'https://www.hdfcbank.com/personal/borrow/popular-loans/parivartan-scholarship',
      keywords: ['underprivileged', 'education', 'financial support', 'need based']
    },
    {
      id: 8,
      title: 'Kishore Vaigyanik Protsahan Yojana (KVPY)',
      provider: 'Indian Institute of Science',
      category: 'STEM',
      amount: 84000,
      deadline: '2024-09-30',
      location: 'All India',
      gpaRequired: 7.0,
      description: 'Fellowship program for students with aptitude for research in science',
      link: 'http://kvpy.iisc.ernet.in/',
      keywords: ['research', 'science', 'fellowship', 'aptitude']
    }
  ].concat(orgScholarships.map(org => ({
    id: org.id + 1000,
    title: org.title,
    provider: org.provider,
    category: org.category,
    amount: parseInt(org.amount),
    deadline: org.deadline,
    location: org.state || 'All India',
    gpaRequired: parseFloat(org.gpaRequired) || 6.0,
    description: org.description,
    link: org.applicationLink || '#',
    keywords: org.eligibility.toLowerCase().split(' ')
  })));

  const calculateScore = (scholarship, userProfile) => {
    let score = 0;
    const userKeywords = [
      ...userProfile.course.toLowerCase().split(' '),
      ...userProfile.interests.toLowerCase().split(' ')
    ].filter(word => word.length > 2);

    // Keyword matching
    scholarship.keywords.forEach(keyword => {
      userKeywords.forEach(userWord => {
        if (keyword.includes(userWord) || userWord.includes(keyword)) {
          score += 10;
        }
      });
    });

    // GPA check
    if (parseFloat(userProfile.gpa) >= scholarship.gpaRequired) {
      score += 20;
    } else {
      score -= 50;
    }

    // Location preference
    if (scholarship.location === 'Global' || 
        scholarship.location.toLowerCase().includes(userProfile.location.toLowerCase())) {
      score += 15;
    }

    // Amount bonus
    score += Math.min(scholarship.amount / 10000, 10);

    return Math.max(0, score);
  };

  const handleSearch = () => {
    if (!formData.course || !formData.interests) {
      toast.error('Please fill in course and interests');
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      const scoredResults = scholarships
        .map(scholarship => ({
          ...scholarship,
          score: calculateScore(scholarship, formData)
        }))
        .filter(result => result.score > 0)
        .sort((a, b) => b.score - a.score);

      setResults(scoredResults);
      setLoading(false);
      toast.success(`Found ${scoredResults.length} matching scholarships!`);
    }, 2000);
  };

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '36px' }}>
          AI Scholarship Search
        </h1>

        <div className="card" style={{ marginBottom: '40px' }}>
          <div className="grid grid-2">
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                Course/Major
              </label>
              <input
                className="input"
                placeholder="e.g., Computer Science, Engineering"
                value={formData.course}
                onChange={(e) => setFormData({...formData, course: e.target.value})}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                Interests/Keywords
              </label>
              <input
                className="input"
                placeholder="e.g., AI, research, leadership"
                value={formData.interests}
                onChange={(e) => setFormData({...formData, interests: e.target.value})}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                GPA
              </label>
              <input
                className="input"
                type="number"
                step="0.1"
                placeholder="e.g., 3.5"
                value={formData.gpa}
                onChange={(e) => setFormData({...formData, gpa: e.target.value})}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                Preferred Location
              </label>
              <input
                className="input"
                placeholder="e.g., USA, UK, Global"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>
          </div>
          <button 
            className="btn btn-primary" 
            onClick={handleSearch}
            style={{ marginTop: '24px', width: '100%' }}
          >
            Search Scholarships with AI
          </button>
        </div>

        {results.length > 0 && (
          <div>
            <h2 style={{ marginBottom: '24px' }}>
              Found {results.length} Matching Scholarships
            </h2>
            <div className="grid" style={{ gap: '24px' }}>
              {results.map((scholarship) => (
                <div key={scholarship.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                    <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>
                      {scholarship.title}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={16} fill="#fbbf24" color="#fbbf24" />
                      <span style={{ fontWeight: '600' }}>{scholarship.score}</span>
                    </div>
                  </div>
                  
                  <p style={{ color: '#6b7280', marginBottom: '16px' }}>
                    {scholarship.description}
                  </p>
                  
                  <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <DollarSign size={16} color="#10b981" />
                      <span>₹{scholarship.amount.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={16} color="#f59e0b" />
                      <span>{scholarship.deadline}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={16} color="#ef4444" />
                      <span>{scholarship.location}</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ 
                      background: '#e0e7ff', 
                      color: '#4f46e5', 
                      padding: '4px 12px', 
                      borderRadius: '16px',
                      fontSize: '14px'
                    }}>
                      {scholarship.category}
                    </span>
                    <a
                      href={scholarship.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      Apply Now <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;