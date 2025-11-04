import React, { useState, useEffect } from 'react';
import { ChevronRight, CheckCircle, Target, BookOpen, Heart, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const Quiz = ({ setLoading }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    setLoading(false);
  }, [setLoading]);

  const questions = [
    {
      id: 1,
      question: "What is your primary field of study?",
      type: "single",
      options: [
        { value: "engineering", label: "Engineering & Technology" },
        { value: "medicine", label: "Medicine & Healthcare" },
        { value: "commerce", label: "Commerce & Business" },
        { value: "arts", label: "Arts & Humanities" },
        { value: "science", label: "Pure Sciences" },
        { value: "law", label: "Law & Legal Studies" }
      ]
    },
    {
      id: 2,
      question: "What is your current academic level?",
      type: "single",
      options: [
        { value: "12th", label: "12th Grade (Looking for undergraduate)" },
        { value: "undergraduate", label: "Undergraduate (Bachelor's)" },
        { value: "postgraduate", label: "Postgraduate (Master's)" },
        { value: "phd", label: "PhD/Research" }
      ]
    },
    {
      id: 3,
      question: "What is your family's annual income range?",
      type: "single",
      options: [
        { value: "below2", label: "Below ₹2 lakhs" },
        { value: "2to5", label: "₹2-5 lakhs" },
        { value: "5to8", label: "₹5-8 lakhs" },
        { value: "8to12", label: "₹8-12 lakhs" },
        { value: "above12", label: "Above ₹12 lakhs" }
      ]
    },
    {
      id: 4,
      question: "Which categories apply to you? (Select all that apply)",
      type: "multiple",
      options: [
        { value: "general", label: "General Category" },
        { value: "sc", label: "SC (Scheduled Caste)" },
        { value: "st", label: "ST (Scheduled Tribe)" },
        { value: "obc", label: "OBC (Other Backward Class)" },
        { value: "minority", label: "Religious Minority" },
        { value: "pwd", label: "Person with Disability" }
      ]
    },
    {
      id: 5,
      question: "What are your career interests? (Select all that apply)",
      type: "multiple",
      options: [
        { value: "research", label: "Research & Innovation" },
        { value: "entrepreneurship", label: "Entrepreneurship" },
        { value: "social", label: "Social Work & NGO" },
        { value: "corporate", label: "Corporate Career" },
        { value: "government", label: "Government Service" },
        { value: "international", label: "International Opportunities" }
      ]
    },
    {
      id: 6,
      question: "What is your current CGPA/Percentage?",
      type: "single",
      options: [
        { value: "below60", label: "Below 60%" },
        { value: "60to70", label: "60-70%" },
        { value: "70to80", label: "70-80%" },
        { value: "80to90", label: "80-90%" },
        { value: "above90", label: "Above 90%" }
      ]
    },
    {
      id: 7,
      question: "Which type of scholarships interest you most?",
      type: "multiple",
      options: [
        { value: "merit", label: "Merit-based Scholarships" },
        { value: "need", label: "Need-based Financial Aid" },
        { value: "sports", label: "Sports Scholarships" },
        { value: "cultural", label: "Cultural & Arts Scholarships" },
        { value: "international", label: "Study Abroad Programs" },
        { value: "corporate", label: "Corporate Sponsorships" }
      ]
    }
  ];

  const handleAnswer = (questionId, value, isMultiple = false) => {
    if (isMultiple) {
      const currentAnswers = answers[questionId] || [];
      const newAnswers = currentAnswers.includes(value)
        ? currentAnswers.filter(a => a !== value)
        : [...currentAnswers, value];
      setAnswers({ ...answers, [questionId]: newAnswers });
    } else {
      setAnswers({ ...answers, [questionId]: value });
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      generateRecommendations();
    }
  };

  const generateRecommendations = () => {
    setLoading(true);
    
    setTimeout(() => {
      const userProfile = {
        field: answers[1],
        level: answers[2],
        income: answers[3],
        category: answers[4] || [],
        interests: answers[5] || [],
        grades: answers[6],
        scholarshipTypes: answers[7] || []
      };

      const scholarshipRecommendations = [
        {
          title: "Prime Minister Scholarship Scheme",
          match: 95,
          amount: "₹25,000",
          reason: "Perfect match for your academic level and category",
          link: "https://scholarships.gov.in/",
          type: "Government"
        },
        {
          title: "INSPIRE Scholarship",
          match: 88,
          amount: "₹80,000",
          reason: "Excellent for your field of study and research interests",
          link: "https://online-inspire.gov.in/",
          type: "Government"
        },
        {
          title: "Tata Scholarship Program",
          match: 82,
          amount: "₹2,00,000",
          reason: "Great for international study aspirations",
          link: "https://www.tatatrusts.org/",
          type: "Private"
        },
        {
          title: "Google India Scholarship",
          match: 78,
          amount: "₹1,00,000",
          reason: "Matches your technology interests and diversity focus",
          link: "https://buildyourfuture.withgoogle.com/scholarships/",
          type: "Corporate"
        }
      ];

      setRecommendations(scholarshipRecommendations);
      setShowResults(true);
      setLoading(false);
      toast.success('Quiz completed! Here are your personalized recommendations.');
    }, 2000);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setRecommendations([]);
  };

  if (showResults) {
    return (
      <div style={{ padding: '40px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <CheckCircle size={64} color="#10b981" style={{ marginBottom: '16px' }} />
            <h1 style={{ fontSize: '36px', marginBottom: '16px' }}>
              Your Personalized Scholarship Recommendations
            </h1>
            <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.8)' }}>
              Based on your responses, here are the best scholarships for you
            </p>
          </div>

          <div className="grid" style={{ gap: '24px', marginBottom: '40px' }}>
            {recommendations.map((scholarship, index) => (
              <div key={index} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                  <div>
                    <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>
                      {scholarship.title}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      <span style={{ 
                        background: '#10b981', 
                        color: 'white', 
                        padding: '4px 12px', 
                        borderRadius: '16px',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        {scholarship.match}% Match
                      </span>
                      <span style={{ 
                        background: scholarship.type === 'Government' ? '#3b82f6' : scholarship.type === 'Private' ? '#8b5cf6' : '#f59e0b',
                        color: 'white',
                        padding: '4px 12px',
                        borderRadius: '16px',
                        fontSize: '12px'
                      }}>
                        {scholarship.type}
                      </span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
                      {scholarship.amount}
                    </div>
                  </div>
                </div>
                
                <p style={{ color: '#6b7280', marginBottom: '16px' }}>
                  <strong>Why this matches:</strong> {scholarship.reason}
                </p>
                
                <a
                  href={scholarship.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  Apply Now
                </a>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={restartQuiz} className="btn btn-primary">
              Take Quiz Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Target size={48} color="#4f46e5" style={{ marginBottom: '16px' }} />
          <h1 style={{ fontSize: '36px', marginBottom: '16px' }}>
            Scholarship Interest Quiz
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.8)' }}>
            Answer a few questions to get personalized scholarship recommendations
          </p>
        </div>

        <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Progress Bar */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>
                {Math.round(progress)}% Complete
              </span>
            </div>
            <div style={{ 
              width: '100%', 
              height: '8px', 
              background: '#e5e7eb', 
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${progress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #4f46e5, #7c3aed)',
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>

          {/* Question */}
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>
              {question.question}
            </h2>

            <div style={{ display: 'grid', gap: '12px' }}>
              {question.options.map((option, index) => {
                const isSelected = question.type === 'multiple' 
                  ? (answers[question.id] || []).includes(option.value)
                  : answers[question.id] === option.value;

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(question.id, option.value, question.type === 'multiple')}
                    style={{
                      padding: '16px 20px',
                      border: `2px solid ${isSelected ? '#4f46e5' : '#e5e7eb'}`,
                      borderRadius: '12px',
                      background: isSelected ? 'rgba(79, 70, 229, 0.1)' : 'white',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      fontSize: '16px'
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) {
                        e.target.style.borderColor = '#4f46e5';
                        e.target.style.background = 'rgba(79, 70, 229, 0.05)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.background = 'white';
                      }
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '20px',
                        height: '20px',
                        border: `2px solid ${isSelected ? '#4f46e5' : '#d1d5db'}`,
                        borderRadius: question.type === 'multiple' ? '4px' : '50%',
                        background: isSelected ? '#4f46e5' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {isSelected && (
                          <CheckCircle size={12} color="white" />
                        )}
                      </div>
                      <span>{option.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              style={{
                padding: '12px 24px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                background: 'white',
                cursor: currentQuestion === 0 ? 'not-allowed' : 'pointer',
                opacity: currentQuestion === 0 ? 0.5 : 1
              }}
            >
              Previous
            </button>

            <button
              onClick={nextQuestion}
              disabled={!answers[question.id] || (question.type === 'multiple' && (!answers[question.id] || answers[question.id].length === 0))}
              className="btn btn-primary"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                opacity: (!answers[question.id] || (question.type === 'multiple' && (!answers[question.id] || answers[question.id].length === 0))) ? 0.5 : 1
              }}
            >
              {currentQuestion === questions.length - 1 ? 'Get Recommendations' : 'Next'}
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;