import React, { useState, useEffect } from 'react';
import { Search, ExternalLink, Calendar, MapPin, DollarSign, GraduationCap } from 'lucide-react';
import toast from 'react-hot-toast';

const CollegeScholarships = ({ setLoading }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [allColleges, setAllColleges] = useState([]);

  useEffect(() => {
    setLoading(false);
    // Load college scholarships data
    const collegeData = [
      {
        id: 1,
        collegeName: 'Indian Institute of Technology Delhi',
        scholarshipName: 'IIT Delhi Merit Scholarship',
        category: 'Merit',
        eligibility: 'Top 10% students in each branch with CGPA above 8.5',
        amount: 100000,
        deadline: '2024-08-15',
        applicationProcess: 'Automatic based on academic performance. No separate application required.',
        contactInfo: 'scholarships@iitd.ac.in | +91-11-2659-1999',
        website: 'https://home.iitd.ac.in/',
        location: 'New Delhi',
        type: 'Government'
      },
      {
        id: 2,
        collegeName: 'Indian Institute of Technology Bombay',
        scholarshipName: 'IIT Bombay Need-based Scholarship',
        category: 'Need-based',
        eligibility: 'Students with family income less than ₹5 lakhs per annum',
        amount: 200000,
        deadline: '2024-07-31',
        applicationProcess: 'Online application through institute portal with income documents',
        contactInfo: 'dosa@iitb.ac.in | +91-22-2572-2545',
        website: 'https://www.iitb.ac.in/',
        location: 'Mumbai, Maharashtra',
        type: 'Government'
      },
      {
        id: 3,
        collegeName: 'Indian Institute of Management Ahmedabad',
        scholarshipName: 'IIM Ahmedabad Diversity Scholarship',
        category: 'Diversity',
        eligibility: 'Women and SC/ST/OBC students with excellent academic record',
        amount: 300000,
        deadline: '2024-06-30',
        applicationProcess: 'Part of admission process. Submit diversity statement with application.',
        contactInfo: 'admissions@iima.ac.in | +91-79-6632-4444',
        website: 'https://www.iima.ac.in/',
        location: 'Ahmedabad, Gujarat',
        type: 'Government'
      },
      {
        id: 4,
        collegeName: 'Delhi University',
        scholarshipName: 'DU Merit Scholarship',
        category: 'Merit',
        eligibility: 'Students with 85%+ in qualifying examination',
        amount: 25000,
        deadline: '2024-09-15',
        applicationProcess: 'Online application through DU admission portal',
        contactInfo: 'info@du.ac.in | +91-11-2766-7049',
        website: 'http://www.du.ac.in/',
        location: 'New Delhi',
        type: 'Government'
      },
      {
        id: 5,
        collegeName: 'Jawaharlal Nehru University',
        scholarshipName: 'JNU Research Scholarship',
        category: 'Research',
        eligibility: 'PhD and M.Phil students with research proposals',
        amount: 31000,
        deadline: '2024-08-20',
        applicationProcess: 'Through research supervisor recommendation and committee evaluation',
        contactInfo: 'registrar@jnu.ac.in | +91-11-2670-4000',
        website: 'https://www.jnu.ac.in/',
        location: 'New Delhi',
        type: 'Government'
      },
      {
        id: 6,
        collegeName: 'Banaras Hindu University',
        scholarshipName: 'BHU Foundation Scholarship',
        category: 'General',
        eligibility: 'Economically disadvantaged students with good academic record',
        amount: 50000,
        deadline: '2024-10-10',
        applicationProcess: 'Application with income proof and academic transcripts',
        contactInfo: 'info@bhu.ac.in | +91-542-230-7000',
        website: 'https://www.bhu.ac.in/',
        location: 'Varanasi, Uttar Pradesh',
        type: 'Government'
      },
      {
        id: 7,
        collegeName: 'University of Mumbai',
        scholarshipName: 'Mumbai University Excellence Award',
        category: 'Excellence',
        eligibility: 'Students with outstanding academic record and extracurricular achievements',
        amount: 75000,
        deadline: '2024-09-05',
        applicationProcess: 'Nomination by department head with portfolio submission',
        contactInfo: 'registrar@mu.ac.in | +91-22-2652-4082',
        website: 'https://mu.ac.in/',
        location: 'Mumbai, Maharashtra',
        type: 'Government'
      },
      {
        id: 8,
        collegeName: 'Anna University',
        scholarshipName: 'Anna University Innovation Scholarship',
        category: 'Innovation',
        eligibility: 'Students with innovative projects and research work',
        amount: 60000,
        deadline: '2024-11-25',
        applicationProcess: 'Project presentation and evaluation by expert committee',
        contactInfo: 'coe@annauniv.edu | +91-44-2235-8000',
        website: 'https://www.annauniv.edu/',
        location: 'Chennai, Tamil Nadu',
        type: 'Government'
      },
      {
        id: 9,
        collegeName: 'Vellore Institute of Technology',
        scholarshipName: 'VIT Merit Scholarship',
        category: 'Merit',
        eligibility: 'Based on VITEEE rank and 12th board marks',
        amount: 100000,
        deadline: '2024-07-15',
        applicationProcess: 'Automatic based on entrance exam performance',
        contactInfo: 'admissions@vit.ac.in | +91-416-220-2020',
        website: 'https://vit.ac.in/',
        location: 'Vellore, Tamil Nadu',
        type: 'Private'
      },
      {
        id: 10,
        collegeName: 'Manipal Academy of Higher Education',
        scholarshipName: 'Manipal Excellence Scholarship',
        category: 'Excellence',
        eligibility: 'Top performers in entrance examination and academic excellence',
        amount: 150000,
        deadline: '2024-08-01',
        applicationProcess: 'Based on entrance test performance and interview',
        contactInfo: 'info@manipal.edu | +91-820-292-3000',
        website: 'https://manipal.edu/',
        location: 'Manipal, Karnataka',
        type: 'Private'
      },
      {
        id: 11,
        collegeName: 'SRM Institute of Science and Technology',
        scholarshipName: 'SRM Merit Scholarship',
        category: 'Merit',
        eligibility: 'High achievers in SRMJEEE with consistent academic performance',
        amount: 80000,
        deadline: '2024-07-20',
        applicationProcess: 'Based on entrance exam rank and academic records',
        contactInfo: 'admissions@srmist.edu.in | +91-44-2741-7000',
        website: 'https://www.srmist.edu.in/',
        location: 'Chennai, Tamil Nadu',
        type: 'Private'
      },
      {
        id: 12,
        collegeName: 'Amity University',
        scholarshipName: 'Amity Scholarship Program',
        category: 'Various',
        eligibility: 'Merit, sports, cultural achievements, and need-based criteria',
        amount: 200000,
        deadline: '2024-08-10',
        applicationProcess: 'Application with supporting documents for respective categories',
        contactInfo: 'info@amity.edu | +91-120-471-5000',
        website: 'https://www.amity.edu/',
        location: 'Noida, Uttar Pradesh',
        type: 'Private'
      }
    ];
    
    setAllColleges(collegeData);
    setResults(collegeData);
  }, [setLoading]);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setResults(allColleges);
      return;
    }

    const filtered = allColleges.filter(college =>
      college.collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.scholarshipName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setResults(filtered);
    toast.success(`Found ${filtered.length} scholarships`);
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '36px', marginBottom: '16px' }}>
            College Scholarships
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.8)', maxWidth: '600px', margin: '0 auto' }}>
            Find scholarships offered by specific colleges and universities across India
          </p>
        </div>

        {/* Search Section */}
        <div className="card" style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'end' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                Search College or Scholarship
              </label>
              <div style={{ position: 'relative' }}>
                <Search size={20} style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#6b7280'
                }} />
                <input
                  className="input"
                  placeholder="e.g., IIT Delhi, VIT, Merit Scholarship"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  style={{ paddingLeft: '44px' }}
                />
              </div>
            </div>
            <button className="btn btn-primary" onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>

        {/* Results */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2>Available Scholarships ({results.length})</h2>
            <div style={{ display: 'flex', gap: '12px' }}>
              <select 
                className="input" 
                style={{ width: 'auto' }}
                onChange={(e) => {
                  if (e.target.value === 'all') {
                    setResults(allColleges);
                  } else {
                    setResults(allColleges.filter(c => c.type === e.target.value));
                  }
                }}
              >
                <option value="all">All Types</option>
                <option value="Government">Government</option>
                <option value="Private">Private</option>
              </select>
              <select 
                className="input" 
                style={{ width: 'auto' }}
                onChange={(e) => {
                  if (e.target.value === 'all') {
                    setResults(allColleges);
                  } else {
                    setResults(allColleges.filter(c => c.category === e.target.value));
                  }
                }}
              >
                <option value="all">All Categories</option>
                <option value="Merit">Merit</option>
                <option value="Need-based">Need-based</option>
                <option value="Research">Research</option>
                <option value="Excellence">Excellence</option>
                <option value="Innovation">Innovation</option>
              </select>
            </div>
          </div>

          <div className="grid" style={{ gap: '24px' }}>
            {results.map((scholarship) => (
              <div key={scholarship.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                  <div>
                    <h3 style={{ fontSize: '20px', marginBottom: '4px', color: '#4f46e5' }}>
                      {scholarship.collegeName}
                    </h3>
                    <h4 style={{ fontSize: '18px', marginBottom: '8px' }}>
                      {scholarship.scholarshipName}
                    </h4>
                  </div>
                  <span style={{
                    background: scholarship.type === 'Government' ? '#dcfce7' : '#fef3c7',
                    color: scholarship.type === 'Government' ? '#166534' : '#92400e',
                    padding: '4px 12px',
                    borderRadius: '16px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {scholarship.type}
                  </span>
                </div>

                <p style={{ color: '#6b7280', marginBottom: '16px', lineHeight: '1.6' }}>
                  {scholarship.eligibility}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <DollarSign size={16} color="#10b981" />
                    <span><strong>Amount:</strong> {formatAmount(scholarship.amount)}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={16} color="#f59e0b" />
                    <span><strong>Deadline:</strong> {scholarship.deadline}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={16} color="#ef4444" />
                    <span><strong>Location:</strong> {scholarship.location}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <GraduationCap size={16} color="#8b5cf6" />
                    <span><strong>Category:</strong> {scholarship.category}</span>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <h5 style={{ marginBottom: '8px', fontWeight: '600' }}>Application Process:</h5>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>
                    {scholarship.applicationProcess}
                  </p>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <h5 style={{ marginBottom: '8px', fontWeight: '600' }}>Contact Information:</h5>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>
                    {scholarship.contactInfo}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{
                    background: '#e0e7ff',
                    color: '#4f46e5',
                    padding: '6px 16px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    {scholarship.category}
                  </span>
                  <a
                    href={scholarship.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    Visit College Website <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {results.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <h3 style={{ marginBottom: '16px' }}>No scholarships found</h3>
              <p style={{ color: '#6b7280' }}>
                Try searching with different keywords or check back later for new scholarships.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CollegeScholarships;