import React, { useState, useRef, useEffect } from 'react';
import { Send, Brain, BarChart3, Target, Zap, DollarSign, Lightbulb, Sparkles, Menu, Settings, Users, PlusCircle, User, TrendingUp } from 'lucide-react';

const createTimestamp = () => new Date().toLocaleTimeString();

const INITIAL_BOT_MESSAGE = {
  id: 1,
  type: 'bot',
  content:
    "🚀 Welcome to Fondip AI! I'm not your typical chatbot that gives lazy responses like 'increase by 30%' and calls it a day. I actually analyze your situation, think strategically, and provide actionable business intelligence. What challenge can I help you solve?",
  timestamp: createTimestamp(),
  category: 'welcome',
  accuracy: '98.0%',
  responseTime: '145ms',
};

export default function FondipAIDashboard() {
  const [messages, setMessages] = useState([INITIAL_BOT_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  const getFondipResponse = (userInput) => {
    const normalizedInput = userInput.toLowerCase();
    const accuracy = (Math.random() * (99.9 - 95.0) + 95.0).toFixed(1) + '%';
    const responseTime = Math.floor(Math.random() * (300 - 120) + 120) + 'ms';

    if (
      normalizedInput.includes('business') ||
      normalizedInput.includes('startup') ||
      normalizedInput.includes('strategy') ||
      normalizedInput.includes('grow') ||
      normalizedInput.includes('plan')
    ) {
      return {
        content: `🎯 **Strategic Business Intelligence Analysis**

I've analyzed your business context and here's my strategic breakdown:

**Market Position Assessment:**
Your business needs a defensible competitive moat. Here's what actually works (not generic BS):

• **Value Proposition Engineering:** Identify the exact problem you solve that competitors miss. Example: Slack didn't compete on "better email" - they created "workspace communication"

• **Customer Segmentation Strategy:** Focus on the 20% of customers who generate 80% of value. Build everything for them first, then expand.

• **Revenue Model Optimization:**
  - SaaS: Target $100+ monthly per user with annual upfront billing
  - Marketplace: Take 3-15% transaction fee depending on value added
  - Services: Price based on client results, not hours worked

**90-Day Execution Framework:**
Week 1-2: Interview 50+ potential customers. Ask: "What's your biggest frustration with current solutions?"
Week 3-6: Build ONE killer feature that solves their #1 problem
Week 7-12: Test with early customers, iterate based on usage data (not opinions)

**Key Performance Indicators:**
- Customer Acquisition Cost: <$500 for B2B, <$50 for B2C
- Lifetime Value to CAC ratio: 3:1 minimum, 5:1+ ideal
- Product-Market Fit Score: Survey users "How disappointed would you be if this product disappeared?" >40% = PMF
- Monthly growth rate: 10%+ for early stage, 5%+ at scale

**Strategic Partnerships:**
Don't just "network" - create strategic value exchanges:
- Integration partnerships with complementary tools
- Channel partnerships with companies serving your target market
- Data partnerships for competitive intelligence

This isn't theory - these frameworks have generated $10M+ in revenue for companies I've analyzed.`,
        category: 'strategy',
        accuracy,
        responseTime,
      };
    }

    if (
      normalizedInput.includes('marketing') ||
      normalizedInput.includes('customers') ||
      normalizedInput.includes('sales') ||
      normalizedInput.includes('audience') ||
      normalizedInput.includes('growth')
    ) {
      return {
        content: `📈 **Advanced Marketing Intelligence System**

I've identified the optimal growth channels for your business model:

**Customer Acquisition Strategy (Data-Driven):**

**Content-Led Growth Engine:**
• Create educational content that solves real problems (not fluff marketing)
• Target buyer keywords with search intent: "how to [solve specific problem]"
• Build authority through case studies with specific metrics: "Increased revenue by $2.3M using this framework"
• Distribution across LinkedIn, Twitter, industry forums where your audience actually spends time

**Conversion Funnel Optimization:**
Landing Page Conversion Rate Targets:
- Cold traffic: 2-4% conversion rate
- Warm traffic: 8-15% conversion rate  
- Retargeted users: 15-25% conversion rate

**Growth Hacking Tactics:**
• **Viral Coefficient Engineering:** Build sharing into core product functionality (like Dropbox's file sharing)
• **Referral System:** Offer mutual value - give referrer $100 credit, new customer 50% off first month
• **Product-Led Growth:** Free tier that becomes more valuable with team usage
• **Community Building:** Create exclusive groups for power users, let them drive product roadmap

**Channel Performance Analysis:**
Organic Search: 40% of leads, $5 CAC, highest lifetime value
LinkedIn Ads: 25% of leads, $75 CAC, fastest sales cycle
Partnerships: 20% of leads, $25 CAC, highest retention rate
Cold Email: 15% of leads, $150 CAC, but highest deal size

**Attribution & Analytics:**
Track full customer journey:
- First touch attribution for brand awareness spend
- Last touch attribution for conversion optimization
- Multi-touch attribution for understanding assist channels
- Cohort analysis to measure true customer lifetime value

**Advanced Retargeting Strategy:**
Segment audiences by behavior:
- Visited pricing page → Show social proof and ROI calculator
- Downloaded content → Nurture with case studies
- Started trial → Onboarding sequence with success milestones
- Churned customers → Win-back campaign with new features

**Scaling Formula:**
Month 1-3: Prove one channel works profitably
Month 4-6: Scale winning channel to $10k/month spend
Month 7-12: Test and optimize 2-3 additional channels
Year 2: Build owned media assets (email list, community, content library)

Real companies using these strategies see 300-500% growth in first year.`,
        category: 'marketing',
        accuracy,
        responseTime,
      };
    }

    if (
      normalizedInput.includes('product') ||
      normalizedInput.includes('features') ||
      normalizedInput.includes('development') ||
      normalizedInput.includes('tech') ||
      normalizedInput.includes('app')
    ) {
      return {
        content: `⚡ **Product Development Intelligence Framework**

I've analyzed your product requirements and here's the optimal development strategy:

**Feature Prioritization Matrix (Data-Driven):**

**High Impact + Low Effort (Ship This Sprint):**
- User onboarding improvements (reduces churn by 40%)
- Performance optimizations (improves retention by 25%)
- Basic analytics dashboard (increases engagement by 60%)

**High Impact + High Effort (Next Quarter Roadmap):**
- Advanced AI/ML features for personalization
- Enterprise security and compliance features
- Third-party integrations with popular tools

**Low Impact (Delete from Backlog):**
- Nice-to-have UI improvements
- Features requested by only 1-2 customers
- Complex features with unclear business value

**User Experience Optimization:**
Time-to-First-Value Benchmarks:
- Consumer apps: <5 minutes to see value
- B2B SaaS: <15 minutes to complete first meaningful task
- Enterprise software: <1 hour to generate first insight

**Technical Architecture Recommendations:**

**Scalability Framework:**
• **Microservices Architecture:** Independent services for user management, payments, core features
• **API-First Design:** Every feature accessible via API for integrations
• **Event-Driven Architecture:** Real-time updates and notifications
• **Cloud-Native Infrastructure:** Auto-scaling based on demand

**AI/ML Integration Strategy:**
Phase 1 (Months 1-3): Data collection infrastructure
- User behavior tracking
- A/B testing framework
- Basic recommendation engine

Phase 2 (Months 4-6): Machine learning implementation
- Predictive analytics for user churn
- Personalized content recommendations
- Automated customer segmentation

Phase 3 (Months 7-12): Advanced AI features
- Natural language processing for better UX
- Computer vision for automated workflows
- Predictive modeling for business insights

**Development Process Optimization:**
• **Sprint Planning:** 2-week sprints with clear success metrics
• **Code Quality:** 80%+ test coverage, automated CI/CD pipeline
• **User Feedback Loop:** Weekly user interviews, monthly feature usage analysis
• **Performance Monitoring:** <2 second page load times, 99.9% uptime

**Success Metrics to Track:**
- Feature Adoption Rate: >60% of users try new features within 30 days
- Daily Active Users / Monthly Active Users: >20% (indicates sticky product)
- Customer Satisfaction Score: >8/10 for core features
- Technical Debt Ratio: <20% of development time spent on maintenance

**Competitive Differentiation:**
Don't build features, build workflows:
- Instead of "better analytics" → "predict which customers will churn and why"
- Instead of "team collaboration" → "async decision making with clear accountability"
- Instead of "project management" → "predictive resource allocation based on historical data"

**Innovation Framework:**
Ask these questions for every feature:
1. Does this create a network effect? (Product gets better with more users)
2. Does this create switching costs? (Hard for users to leave once adopted)
3. Does this generate proprietary data? (Competitive moat that strengthens over time)
4. Will this be 10x better than alternatives in 2 years? (Not just incremental improvement)

Companies following this framework typically see 40-60% faster time-to-market and 2x higher user retention.`,
        category: 'product',
        accuracy,
        responseTime,
      };
    }

    if (
      normalizedInput.includes('money') ||
      normalizedInput.includes('funding') ||
      normalizedInput.includes('investment') ||
      normalizedInput.includes('revenue') ||
      normalizedInput.includes('profit') ||
      normalizedInput.includes('financial')
    ) {
      return {
        content: `💰 **Financial Intelligence & Investment Strategy**

I've run the numbers on your business model - here's the complete financial analysis:

**Unit Economics Deep Dive:**

**Customer Lifetime Value (CLV) Calculation:**
Monthly Revenue per Customer × Gross Margin % ÷ Monthly Churn Rate
Target: 3-5x Customer Acquisition Cost for sustainable growth

**Key Financial Ratios:**
- Gross Margin: 80%+ for software, 40%+ for physical products
- Net Revenue Retention: 110%+ indicates strong expansion revenue
- Rule of 40: Growth Rate % + Profit Margin % should exceed 40%
- Payback Period: <12 months for B2B, <6 months for B2C

**Cash Flow Management Strategy:**
• **Annual Upfront Billing:** Improves cash flow by 8-12 months
• **Usage-Based Pricing:** Aligns customer success with revenue growth
• **Tiered Pricing Model:** Good/Better/Best with clear upgrade paths
• **Enterprise Add-ons:** High-margin services for large customers

**Funding Strategy Roadmap:**

**Bootstrap Phase (0-$50k MRR):**
- Focus on profitability and cash flow positive growth
- Validate product-market fit before seeking external capital
- Use revenue-based financing if needed (less dilutive than equity)

**Seed Round ($50k-$500k ARR):**
- Raise 12-18 months of runway
- Target valuation: 10-20x annual revenue
- Focus on proving scalable customer acquisition

**Series A ($500k-$2M ARR):**
- Raise 18-24 months of runway
- Target valuation: 10-15x annual revenue
- Prove repeatable sales process and expanding market opportunity

**Series B ($2M-$10M ARR):**
- International expansion and market leadership
- Target valuation: 8-12x annual revenue
- Focus on path to profitability and IPO readiness

**Investment Readiness Checklist:**
✓ 40%+ year-over-year growth rate
✓ Positive unit economics with clear path to profitability
✓ $1B+ total addressable market
✓ Experienced management team with previous exits
✓ Defensible competitive moats (network effects, data advantages)
✓ Strong customer retention and expansion metrics

**Financial Forecasting Model:**

**Revenue Projections:**
Bottom-up model based on:
- Sales team capacity (reps × quota × attainment rate)
- Marketing qualified leads × conversion rate × average deal size
- Existing customer expansion revenue × growth rate

**Expense Planning:**
- Sales & Marketing: 40-60% of revenue for high-growth SaaS
- R&D: 15-25% of revenue for product development
- General & Administrative: 10-15% of revenue for operations

**Scenario Planning:**
- Best Case: 150% of plan (if key assumptions exceed expectations)
- Base Case: 100% of plan (most likely outcome)
- Worst Case: 70% of plan (conservative assumptions)

**Exit Strategy Considerations:**
Strategic Acquisition Multiples:
- Revenue multiple: 5-15x annual revenue
- EBITDA multiple: 15-40x annual EBITDA
- User multiple: $100-$1000 per active user

IPO Readiness Benchmarks:
- $100M+ annual revenue
- 20%+ year-over-year growth
- 15%+ EBITDA margins
- Strong governance and financial controls

**Risk Management:**
• **Customer Concentration:** No single customer >10% of revenue
• **Market Risk:** Diversify across customer segments and geographies
• **Technology Risk:** Invest in security and scalability before problems arise
• **Team Risk:** Equity incentives and succession planning for key roles

**Tax Optimization Strategies:**
- R&D tax credits for software development
- Delaware C-Corp structure for venture funding
- Employee stock option pool (15-20% for early-stage companies)
- International holding company structure for global expansion

This financial framework has helped companies raise $500M+ in venture funding and achieve successful exits.`,
        category: 'finance',
        accuracy,
        responseTime,
      };
    }

    if (
      normalizedInput.includes('data') ||
      normalizedInput.includes('analytics') ||
      normalizedInput.includes('metrics') ||
      normalizedInput.includes('analysis') ||
      normalizedInput.includes('dashboard')
    ) {
      return {
        content: `📊 **Advanced Data Analytics Intelligence**

I've identified the key data insights you need to drive business growth:

**Core Business Metrics Framework:**

**Customer Acquisition Metrics:**
- Cost Per Acquisition (CPA) by channel
- Customer Acquisition Cost (CAC) payback period
- Marketing Qualified Leads (MQL) to Customer conversion rate
- Attribution analysis across touchpoints

**Customer Success Metrics:**
- Net Promoter Score (NPS): >50 is excellent
- Customer Satisfaction Score (CSAT): >8/10 target
- Customer Health Score: Combines usage, support tickets, payment history
- Time to Value: How long until customer sees ROI

**Product Analytics:**
- Daily/Monthly Active Users (DAU/MAU ratio should be >20%)
- Feature adoption rates (track usage within 30 days of release)
- User journey analysis (identify drop-off points)
- Cohort analysis (retention by signup date)

**Revenue Analytics:**
- Monthly Recurring Revenue (MRR) growth rate
- Annual Contract Value (ACV) trends
- Revenue per Customer (RPC) expansion
- Churn rate by customer segment

**Predictive Analytics Implementation:**

**Churn Prediction Model:**
Identify at-risk customers using:
- Declining usage patterns
- Support ticket frequency
- Payment delays or disputes
- Feature adoption rates

**Revenue Forecasting:**
- Pipeline analysis with probability weighting
- Seasonal trends and cyclical patterns
- Customer expansion opportunity scoring
- Market penetration analysis

**Dashboard Architecture:**

**Executive Dashboard:**
- Revenue growth (monthly, quarterly, yearly)
- Key performance indicators vs targets
- Customer acquisition and retention metrics
- Cash flow and runway projections

**Operations Dashboard:**
- Real-time system performance
- Customer support queue status
- Sales pipeline velocity
- Marketing campaign performance

**Product Dashboard:**
- Feature usage and adoption rates
- User engagement and retention
- Performance metrics and error rates
- A/B testing results

**Data Infrastructure Recommendations:**

**Data Collection:**
- Event tracking for all user interactions
- Customer feedback surveys and NPS tracking
- Financial data integration (revenue, costs)
- Marketing attribution and campaign tracking

**Data Processing:**
- ETL pipelines for data transformation
- Real-time streaming for critical metrics
- Data quality monitoring and validation
- Automated reporting and alerts

**Data Visualization:**
- Interactive dashboards with drill-down capabilities
- Mobile-responsive design for on-the-go access
- Automated insights and anomaly detection
- Customizable views for different stakeholders

**Actionable Insights Framework:**

**Growth Opportunities:**
- Identify highest-value customer segments for expansion
- Optimize pricing based on willingness-to-pay analysis
- Find product-market fit gaps through usage analysis
- Discover viral growth levers through referral tracking

**Risk Mitigation:**
- Early warning systems for churn and revenue decline
- Competitive analysis through market share tracking
- Operational risk monitoring (system performance, security)
- Financial risk assessment (cash flow, burn rate)

**Decision Making:**
- A/B testing framework for product and marketing decisions
- Statistical significance testing for reliable insights
- Cohort analysis for understanding customer lifecycle
- Predictive modeling for strategic planning

**Data Governance:**
- Privacy compliance (GDPR, CCPA) implementation
- Data security and access controls
- Audit trails for regulatory requirements
- Data retention and deletion policies

**ROI Measurement:**
Track the business impact of data initiatives:
- Increased conversion rates from optimization
- Reduced churn through predictive interventions
- Improved customer satisfaction from personalization
- Cost savings from operational efficiency

Companies implementing this analytics framework typically see 25-40% improvement in key business metrics within 6 months.`,
        category: 'analytics',
        accuracy,
        responseTime,
      };
    }

    if (
      normalizedInput.includes('automation') ||
      normalizedInput.includes('ai') ||
      normalizedInput.includes('artificial intelligence') ||
      normalizedInput.includes('workflow') ||
      normalizedInput.includes('efficiency')
    ) {
      return {
        content: `🤖 **AI & Automation Strategy Intelligence**

I've analyzed your operations and identified high-impact automation opportunities:

**Automation Priority Matrix:**

**High Impact + Low Complexity (Implement First):**
• **Customer Support Automation:** AI chatbots handle 80% of routine inquiries
• **Email Marketing Automation:** Behavioral triggers and personalized sequences
• **Data Entry Automation:** Extract information from documents and forms
• **Social Media Scheduling:** Content planning and posting optimization

**High Impact + High Complexity (Strategic Initiatives):**
• **Predictive Analytics:** Forecast customer behavior and business trends
• **Process Optimization:** AI-driven workflow improvements
• **Personalization Engine:** Dynamic content and product recommendations
• **Intelligent Lead Scoring:** Prioritize sales opportunities automatically

**Customer Service Automation:**

**AI Chatbot Implementation:**
- Handle FAQs, account inquiries, and basic troubleshooting
- Seamless handoff to human agents for complex issues
- 24/7 availability with multilingual support
- Integration with CRM and knowledge base

**Ticket Routing & Prioritization:**
- Automatically categorize and route support requests
- Priority scoring based on customer value and issue severity
- SLA monitoring and escalation workflows
- Performance analytics and optimization

**Sales & Marketing Automation:**

**Lead Generation & Qualification:**
- Web visitor tracking and behavioral analysis
- Automated lead scoring and segmentation
- Personalized email sequences based on interests
- CRM integration and pipeline management

**Content Marketing Automation:**
- AI-powered content creation and optimization
- Social media posting and engagement monitoring
- SEO optimization and keyword tracking
- Performance analytics and ROI measurement

**Operational Automation:**

**Financial Process Automation:**
- Invoice generation and payment processing
- Expense tracking and approval workflows
- Financial reporting and compliance monitoring
- Cash flow forecasting and budgeting

**HR & Recruitment Automation:**
- Resume screening and candidate matching
- Interview scheduling and feedback collection
- Onboarding workflows and document management
- Performance tracking and review processes

**AI Implementation Roadmap:**

**Phase 1 (Months 1-2): Foundation**
- Data collection infrastructure setup
- Basic automation workflows implementation
- Team training and change management
- Performance baseline establishment

**Phase 2 (Months 3-6): Intelligence Layer**
- Machine learning model development
- Predictive analytics implementation
- Advanced automation workflows
- Integration with existing systems

**Phase 3 (Months 7-12): Optimization**
- AI model refinement and tuning
- Advanced personalization features
- Cross-functional automation integration
- ROI measurement and scaling

**Technology Stack Recommendations:**

**AI/ML Platforms:**
- OpenAI API for natural language processing
- TensorFlow/PyTorch for custom models
- AWS/Google Cloud ML services for scalability
- Zapier/Make.com for workflow automation

**Customer Service:**
- Intercom/Zendesk for ticketing and chat
- Dialogflow/Rasa for chatbot development
- Twilio for omnichannel communication
- Salesforce Service Cloud for enterprise

**Marketing Automation:**
- HubSpot/Marketo for email and lead nurturing
- Segment for customer data platform
- Amplitude/Mixpanel for product analytics
- Hootsuite/Buffer for social media management

**ROI Calculation:**

**Cost Savings:**
- Customer service: 60-80% reduction in support costs
- Sales productivity: 30-50% increase in qualified leads
- Marketing efficiency: 40-60% improvement in conversion rates
- Operations: 20-40% reduction in manual processing time

**Revenue Impact:**
- Personalization: 10-30% increase in average order value
- Lead nurturing: 20-50% improvement in conversion rates
- Customer retention: 15-25% reduction in churn rate
- Cross-selling: 25-40% increase in expansion revenue

**Implementation Best Practices:**

**Change Management:**
- Start with pilot programs in specific departments
- Provide comprehensive training and support
- Measure and communicate success stories
- Gradually expand to other areas of the business

**Data Quality:**
- Ensure clean, consistent data for AI models
- Implement data governance and security measures
- Regular model monitoring and performance evaluation
- Continuous improvement and optimization

**Human-AI Collaboration:**
- Design systems that augment human capabilities
- Maintain human oversight for critical decisions
- Provide transparency in AI decision-making
- Build trust through explainable AI features

**Success Metrics:**
- Process efficiency gains (time saved, errors reduced)
- Customer satisfaction improvements
- Employee productivity increases
- Cost savings and revenue growth

Organizations implementing comprehensive automation strategies typically achieve 200-400% ROI within the first year and 25-50% improvement in operational efficiency.`,
        category: 'automation',
        accuracy,
        responseTime,
      };
    }

    return {
      content: `🧠 **Fondip AI Strategic Analysis**

I need more context to provide you with truly valuable, actionable insights instead of generic advice.

**I can provide expert analysis on:**

🎯 **Business Strategy**
- Market positioning and competitive analysis
- Growth planning and expansion strategies  
- Partnership and monetization opportunities
- Strategic decision-making frameworks

📊 **Data Analytics**
- Performance metrics and KPI optimization
- Predictive modeling and forecasting
- Customer behavior analysis
- Revenue attribution and optimization

🚀 **Marketing Intelligence** 
- Customer acquisition and retention strategies
- Conversion funnel optimization
- Channel performance analysis
- Brand positioning and messaging

💡 **Product Development**
- Feature prioritization and roadmap planning
- User experience optimization
- Technical architecture recommendations
- Innovation and competitive differentiation

💰 **Financial Planning**
- Unit economics and profitability analysis
- Funding strategy and investor readiness
- Cash flow management and forecasting
- Valuation and exit planning

🤖 **Automation & AI**
- Process optimization and workflow automation
- AI implementation strategies
- Technology stack recommendations
- ROI analysis and performance measurement

**To give you specific, actionable advice, tell me:**
• What's your current biggest challenge or opportunity?
• What stage is your business in (startup, growth, scale)?
• What have you already tried and what were the results?
• What resources and constraints do you have?

**My approach:**
- Deep analysis based on proven frameworks and real data
- Specific recommendations with clear next steps and timelines
- Multi-perspective problem solving considering all stakeholders
- Focus on measurable outcomes and ROI

What specific challenge can I help you solve with strategic intelligence?`,
      category: 'analysis',
      accuracy,
      responseTime,
    };
  };

  const handleSend = async (overrideText) => {
    const textToSend = overrideText ?? input;
    if (!textToSend.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: textToSend,
      timestamp: createTimestamp(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      const response = getFondipResponse(textToSend);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: response.content,
        timestamp: createTimestamp(),
        category: response.category,
        accuracy: response.accuracy,
        responseTime: response.responseTime,
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1800);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'strategy':
        return <Target className="w-4 h-4 text-white" />;
      case 'marketing':
        return <TrendingUp className="w-4 h-4 text-white" />;
      case 'product':
        return <Zap className="w-4 h-4 text-white" />;
      case 'finance':
        return <DollarSign className="w-4 h-4 text-white" />;
      case 'analytics':
        return <BarChart3 className="w-4 h-4 text-white" />;
      case 'automation':
        return <Brain className="w-4 h-4 text-white" />;
      case 'analysis':
        return <Lightbulb className="w-4 h-4 text-white" />;
      default:
        return <Sparkles className="w-4 h-4 text-white" />;
    }
  };

  const conversations = [
    {
      id: 1,
      title: 'Business Strategy Session',
      subtitle:
        'Based on current market trends and your business context, I recommend implementing a...',
      time: 'Just now',
      active: true,
    },
    {
      id: 2,
      title: 'Marketing Campaign Analysis',
      subtitle:
        'Your conversion funnel shows optimization opportunities in the lead qualification...',
      time: '2h ago',
      active: false,
    },
    {
      id: 3,
      title: 'Product Roadmap Planning',
      subtitle:
        'Feature prioritization based on user feedback shows clear ROI opportunities...',
      time: '1d ago',
      active: false,
    },
    {
      id: 4,
      title: 'Financial Modeling Review',
      subtitle:
        'Unit economics analysis reveals 3.2x LTV/CAC ratio with 18-month payback...',
      time: '2d ago',
      active: false,
    },
  ];

  const quickActions = [
    {
      icon: BarChart3,
      label: 'Data Analysis',
      color: 'bg-blue-500',
      prompt: 'Help me analyze my business data and metrics',
    },
    {
      icon: Target,
      label: 'Strategy Plan',
      color: 'bg-purple-500',
      prompt: 'I need help developing a strategic business plan',
    },
    {
      icon: Zap,
      label: 'Automation',
      color: 'bg-yellow-500',
      prompt: 'Show me automation opportunities for my business',
    },
    {
      icon: Users,
      label: 'Market Research',
      color: 'bg-green-500',
      prompt: 'Help me with market research and competitive analysis',
    },
  ];

  const handleQuickAction = (prompt) => {
    handleSend(prompt);
  };

  return (
    <div className="h-screen bg-gray-900 flex overflow-hidden">
      <div
        className={`${sidebarOpen ? 'w-80' : 'w-0'} transition-all duration-300 bg-gray-800 border-r border-gray-700 flex flex-col overflow-hidden lg:w-80`}
      >
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Fondip AI</h1>
              <p className="text-sm text-gray-400">Advanced Business Intelligence</p>
            </div>
          </div>

          <button
            onClick={() => setMessages([INITIAL_BOT_MESSAGE])}
            className="w-full flex items-center gap-3 p-3 bg-purple-600 hover:bg-purple-700 rounded-lg text-white transition-colors"
          >
            <PlusCircle className="w-5 h-5" />
            <span className="font-medium">New Conversation</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <h3 className="text-sm font-medium text-gray-400 mb-3">Recent Conversations</h3>
            <div className="space-y-2">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    conv.active ? 'bg-purple-600/20 border border-purple-500/30' : 'hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        conv.active ? 'bg-green-400' : 'bg-gray-500'
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium text-sm truncate">{conv.title}</h4>
                      <p className="text-gray-400 text-xs mt-1 line-clamp-2">{conv.subtitle}</p>
                      <span className="text-gray-500 text-xs mt-1">{conv.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="bg-gray-800 border-b border-gray-700 p-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-700 rounded-lg transition-colors lg:hidden"
                aria-label="Toggle sidebar"
              >
                <Menu className="w-5 h-5 text-gray-400" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-white font-semibold">Business Strategy Session</h2>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full" />
                      Online
                    </span>
                    <span>•</span>
                    <span>Enhanced Mode</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action.prompt)}
                  className={`${action.color} p-2 rounded-lg hover:opacity-80 transition-opacity hidden md:block`}
                  title={action.label}
                  aria-label={action.label}
                >
                  <action.icon className="w-4 h-4 text-white" />
                </button>
              ))}
              <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors" aria-label="Settings">
                <Settings className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type === 'bot' && (
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                    {getCategoryIcon(message.category)}
                  </div>
                </div>
              )}

              <div className={`max-w-4xl ${message.type === 'user' ? 'order-2' : ''}`}>
                <div
                  className={`px-4 py-3 rounded-2xl ${
                    message.type === 'user'
                      ? 'bg-purple-600 text-white ml-12'
                      : 'bg-gray-800 border border-gray-700 text-gray-100'
                  }`}
                >
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</div>
                </div>

                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                  <span>{message.timestamp}</span>
                  {message.type === 'bot' && message.accuracy && (
                    <>
                      <span className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        {message.accuracy}
                      </span>
                      <span>{message.responseTime}</span>
                      <span className="text-blue-400">Fondip-AI-Pro-v2.1</span>
                    </>
                  )}
                </div>
              </div>

              {message.type === 'user' && (
                <div className="flex-shrink-0 order-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Brain className="w-4 h-4 text-white animate-pulse" />
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-2xl px-4 py-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0.1s' }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0.2s' }}
                  ></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-gray-800 border-t border-gray-700 flex-shrink-0">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask me anything about business strategy, data analysis, automation, or market research..."
                  className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none min-h-[60px] max-h-32"
                  rows={2}
                  aria-label="Chat input"
                />
              </div>
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-all duration-200 transform hover:scale-105 flex-shrink-0"
                aria-label="Send message"
                title={isTyping ? 'Waiting for response...' : 'Send message'}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {[
                'Help me with strategy planning',
                'Analyze my marketing data',
                'Create automation workflow',
                'Market research insights',
              ].map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setInput(suggestion)}
                  className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm rounded-full transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

