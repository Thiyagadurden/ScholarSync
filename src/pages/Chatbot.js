import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User } from 'lucide-react';
import toast from 'react-hot-toast';

const Chatbot = ({ setLoading }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your AI scholarship assistant. I can help you find scholarships, answer questions about applications, and provide personalized recommendations. What would you like to know?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setLoading(false);
  }, [setLoading]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const scholarshipDatabase = {
    'stem': [
      'Google Lime Scholarship for students with disabilities in CS',
      'NSF Graduate Research Fellowship for STEM research',
      'Microsoft Scholarship for underrepresented minorities in tech'
    ],
    'arts': [
      'National YoungArts Foundation scholarships',
      'Scholastic Art & Writing Awards',
      'Creative Writing scholarships from various universities'
    ],
    'business': [
      'Goldman Sachs scholarship for business students',
      'KPMG Future Leaders Program',
      'Deloitte scholarship for accounting majors'
    ],
    'general': [
      'Gates Millennium Scholars Program',
      'Rhodes Scholarship for Oxford University',
      'Fulbright Foreign Student Program'
    ]
  };

  const generateResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Scholarship recommendations
    if (message.includes('computer science') || message.includes('engineering') || message.includes('stem')) {
      return `Based on your interest in STEM, here are some great Indian scholarships:

🎯 **Top STEM Scholarships in India:**
• INSPIRE Scholarship - ₹80,000 for natural sciences students
• KVPY Fellowship - ₹84,000 for research aptitude in science
• Google India Scholarship - ₹1,00,000 for diversity in tech
• Microsoft India Scholarship - ₹1,50,000 for CS students

💡 **Tips for STEM applications:**
- Highlight your technical projects and research
- Emphasize problem-solving skills
- Include any coding competitions or hackathons
- Show innovation and creativity in your work

Would you like specific application tips for any of these?`;
    }
    
    if (message.includes('gpa') || message.includes('grade')) {
      return `GPA requirements vary by scholarship:

📊 **GPA Guidelines:**
• **3.0-3.3:** Community scholarships, local awards
• **3.4-3.6:** State scholarships, merit-based awards  
• **3.7+:** Prestigious national scholarships (Rhodes, Gates)

💪 **If your GPA is lower:**
- Focus on need-based scholarships
- Highlight extracurricular achievements
- Write compelling personal essays
- Apply to scholarships that value leadership over grades

What's your current GPA range? I can suggest specific scholarships!`;
    }
    
    if (message.includes('essay') || message.includes('writing')) {
      return `Great scholarship essays have these elements:

✍️ **Essay Writing Tips:**
• **Hook:** Start with a compelling story or question
• **Show, don't tell:** Use specific examples and experiences
• **Connect to goals:** Link your past to future aspirations
• **Be authentic:** Let your unique voice shine through
• **Address the prompt:** Answer exactly what they're asking

📝 **Common essay topics:**
- Overcoming challenges
- Leadership experiences  
- Career goals and impact
- Community service

Need help with a specific essay prompt? Share it and I'll provide targeted advice!`;
    }
    
    if (message.includes('deadline') || message.includes('when')) {
      return `Scholarship deadlines vary throughout the year:

📅 **Typical Timeline:**
• **Fall (Sept-Nov):** Most competitive scholarships open
• **Winter (Dec-Feb):** Many applications due
• **Spring (Mar-May):** Late-cycle opportunities
• **Summer (Jun-Aug):** Next year's applications open

⏰ **Pro tip:** Start applications 2-3 months before deadlines!

🔔 **Current opportunities (hypothetical dates):**
- Gates Scholarship: January 15, 2024
- Rhodes Scholarship: October 1, 2024  
- Fulbright: May 15, 2024

Want me to help you create a scholarship calendar?`;
    }
    
    if (message.includes('international') || message.includes('study abroad')) {
      return `International study scholarships are amazing opportunities:

🌍 **Top International Programs for Indians:**
• **Tata Scholarship:** Cornell University, USA - ₹20 lakhs
• **Fulbright-Nehru:** Study/research in USA
• **Chevening:** UK government scholarships
• **DAAD:** German academic exchange
• **Commonwealth Scholarship:** UK universities

💰 **What they typically cover:**
- Full tuition fees
- Living expenses
- Travel costs
- Health insurance

📋 **Application requirements:**
- Strong academic record (usually 3.5+ GPA)
- Language proficiency tests
- Research proposal (for research programs)
- Letters of recommendation

Which country interests you most for study abroad?`;
    }
    
    if (message.includes('help') || message.includes('how')) {
      return `I'm here to help with all your scholarship needs! Here's what I can assist with:

🎯 **Scholarship Search:**
- Find scholarships by major, GPA, demographics
- Identify deadlines and requirements
- Suggest lesser-known opportunities

📝 **Application Help:**
- Essay writing tips and feedback
- Interview preparation
- Document organization

💡 **Strategy Advice:**
- Create application timelines
- Prioritize opportunities
- Maximize your chances

🔍 **Specific Questions:**
- Eligibility requirements
- Application processes
- Award amounts and benefits

Just ask me anything! For example:
"Find scholarships for business majors"
"Help with scholarship essay"
"What are the requirements for Rhodes Scholarship?"`;
    }
    
    // Default responses for common greetings
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return `Hello! 👋 I'm excited to help you find the perfect scholarships. 

To get started, tell me:
• What's your major or field of interest?
• What's your current GPA range?
• Are you interested in studying abroad?
• Any specific scholarship questions?

I have access to information about hundreds of scholarships and can provide personalized recommendations!`;
    }
    
    // Fallback response
    return `That's a great question! While I don't have specific information about that topic, here are some ways I can help:

🔍 **I can assist with:**
- Finding Indian scholarships by major (STEM, Arts, Commerce, etc.)
- CGPA and eligibility requirements for Indian students
- Application tips and essay writing
- Deadlines and timelines
- College-specific scholarships
- Government vs private scholarships

💬 **Try asking:**
- "Find scholarships for [your major]"
- "What GPA do I need for competitive scholarships?"
- "Help me write a scholarship essay"
- "When are scholarship deadlines?"

What specific aspect of scholarships would you like to explore?`;
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: generateResponse(inputText),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '36px' }}>
          AI Scholarship Assistant
        </h1>

        <div className="card" style={{ height: '600px', display: 'flex', flexDirection: 'column' }}>
          {/* Messages */}
          <div style={{ 
            flex: 1, 
            overflowY: 'auto', 
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  flexDirection: message.sender === 'user' ? 'row-reverse' : 'row'
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: message.sender === 'user' 
                    ? 'linear-gradient(135deg, #4f46e5, #7c3aed)' 
                    : 'linear-gradient(135deg, #10b981, #059669)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {message.sender === 'user' ? 
                    <User size={20} color="white" /> : 
                    <Bot size={20} color="white" />
                  }
                </div>
                
                <div style={{
                  maxWidth: '70%',
                  padding: '12px 16px',
                  borderRadius: '16px',
                  background: message.sender === 'user' 
                    ? 'linear-gradient(135deg, #4f46e5, #7c3aed)' 
                    : '#f3f4f6',
                  color: message.sender === 'user' ? 'white' : '#333',
                  whiteSpace: 'pre-wrap',
                  lineHeight: '1.5'
                }}>
                  {message.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Bot size={20} color="white" />
                </div>
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '16px',
                  background: '#f3f4f6',
                  color: '#666'
                }}>
                  AI is thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={{ 
            padding: '20px', 
            borderTop: '1px solid #e5e7eb',
            display: 'flex',
            gap: '12px'
          }}>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about scholarships, applications, or anything else..."
              style={{
                flex: 1,
                padding: '12px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                resize: 'none',
                minHeight: '50px',
                maxHeight: '120px',
                fontFamily: 'inherit'
              }}
              rows="1"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              style={{
                padding: '12px 16px',
                background: inputText.trim() && !isTyping 
                  ? 'linear-gradient(135deg, #4f46e5, #7c3aed)' 
                  : '#d1d5db',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: inputText.trim() && !isTyping ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: '50px'
              }}
            >
              <Send size={20} />
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ marginTop: '24px' }}>
          <h3 style={{ marginBottom: '16px', textAlign: 'center' }}>Quick Questions</h3>
          <div className="grid grid-3">
            {[
              'Find STEM scholarships',
              'Help with scholarship essays',
              'What GPA do I need?',
              'International study options',
              'Scholarship deadlines',
              'Application tips'
            ].map((question, index) => (
              <button
                key={index}
                onClick={() => {
                  setInputText(question);
                  setTimeout(handleSendMessage, 100);
                }}
                style={{
                  padding: '12px 16px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontSize: '14px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(79, 70, 229, 0.1)';
                  e.target.style.borderColor = '#4f46e5';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.9)';
                  e.target.style.borderColor = '#e5e7eb';
                }}
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;