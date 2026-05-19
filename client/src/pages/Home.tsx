import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Menu, X, ChevronDown, Leaf, TrendingUp, Zap, Trophy } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function Home() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const contactFormRef = useRef<HTMLDivElement>(null);

  const submitContactMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success('Message sent! Thank you for reaching out.');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to send message. Please try again.');
      setIsSubmitting(false);
    },
  });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }
    setIsSubmitting(true);
    await submitContactMutation.mutateAsync(formData);
  };

  const handleNavClick = (section: string) => {
    setActiveSection(section);
    setIsNavOpen(false);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'education', 'certifications', 'interests', 'skills', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg text-primary">Vaishak H N</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {['home', 'about', 'experience', 'education', 'certifications', 'interests', 'skills', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`text-sm font-medium transition-colors capitalize ${
                  activeSection === item
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsNavOpen(!isNavOpen)}
          >
            {isNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isNavOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="container py-4 flex flex-col gap-3">
              {['home', 'about', 'experience', 'education', 'certifications', 'interests', 'skills', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className="text-left text-sm font-medium text-muted-foreground hover:text-foreground capitalize transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 md:py-32 bg-gradient-to-br from-background via-muted/30 to-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <div className="inline-block mb-6 px-4 py-2 bg-accent/20 rounded-full border border-accent/30">
              <span className="text-sm font-medium text-primary">Welcome to my portfolio</span>
            </div>

            <h1 className="mb-6 text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Vaishak H N
            </h1>

            <p className="text-xl md:text-2xl text-secondary mb-4 font-semibold">
              Beat Forest Officer
            </p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              A dedicated professional with a foundation in Commerce, passionate about forestry conservation, financial markets, artificial intelligence, and endurance athletics. Currently serving in the Karnataka Forest Department with a commitment to environmental stewardship and continuous learning.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => handleNavClick('about')}
              >
                Explore My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => handleNavClick('contact')}
              >
                Get in Touch
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-primary/50" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary">About Me</h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  I am a dedicated and disciplined professional with a strong foundation in Commerce and current service in the Karnataka Forest Department. My career is built on combining analytical skills with a passion for continuous learning in emerging technologies, financial markets, and data science.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  As a Beat Forest Officer, I am engaged in comprehensive training and duty preparation for forestry management and conservation. I maintain high physical endurance and discipline, crucial for active field operations and environmental protection.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  My professional philosophy centers on excellence, adaptability, and a commitment to public service while continuously expanding my knowledge in emerging domains.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <Card className="p-6 bg-muted/50 border-accent/20 hover-lift">
                  <Leaf className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Forestry</h3>
                  <p className="text-sm text-muted-foreground">Conservation and environmental management</p>
                </Card>
                <Card className="p-6 bg-muted/50 border-accent/20 hover-lift">
                  <TrendingUp className="w-8 h-8 text-accent mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Finance</h3>
                  <p className="text-sm text-muted-foreground">Market analysis and investment strategy</p>
                </Card>
                <Card className="p-6 bg-muted/50 border-accent/20 hover-lift">
                  <Zap className="w-8 h-8 text-secondary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Technology</h3>
                  <p className="text-sm text-muted-foreground">AI, data science, and innovation</p>
                </Card>
                <Card className="p-6 bg-muted/50 border-accent/20 hover-lift">
                  <Trophy className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Athletics</h3>
                  <p className="text-sm text-muted-foreground">Marathon running and fitness</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary">Professional Experience</h2>

            <Card className="p-8 bg-background border-primary/20 hover-lift">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary">Beat Forest Officer (Forest Guard)</h3>
                  <p className="text-lg text-secondary font-semibold">Karnataka Forest Department</p>
                  <p className="text-sm text-muted-foreground">Chamarajanagar Circle</p>
                </div>
                <span className="text-sm font-semibold text-accent mt-4 md:mt-0">October 2025 – Present</span>
              </div>

              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Engaged in comprehensive training and duty preparation for forestry management and conservation</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Maintaining high physical endurance and discipline, crucial for active field operations and environmental protection</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Demonstrating strong commitment to public service and regional ecological administration</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary">Education</h2>

            <Card className="p-8 bg-muted/50 border-accent/20 hover-lift">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary">Bachelor of Commerce (B.Com)</h3>
                  <p className="text-lg text-secondary font-semibold">Mysore University</p>
                </div>
              </div>
              <p className="text-muted-foreground">A comprehensive foundation in commerce, accounting, and business principles, providing strong analytical and financial literacy skills.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary">Certifications & Continuous Learning</h2>

            <p className="text-lg text-muted-foreground text-center mb-12">
              Actively upskilling through premier digital learning platforms to stay at the forefront of emerging technologies and financial markets.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'Advanced Financial Analytics', platform: 'NPTEL', icon: TrendingUp },
                { title: 'Financial Derivatives & Risk Management', platform: 'NPTEL', icon: TrendingUp },
                { title: 'Data Science', platform: 'SWAYAM', icon: Zap },
                { title: 'Digital Marketing', platform: 'SWAYAM', icon: Zap },
                { title: 'Professional Development Sessions', platform: 'Infosys Springboard', icon: Trophy },
              ].map((cert, idx) => {
                const Icon = cert.icon;
                return (
                  <Card key={idx} className="p-6 bg-background border-primary/20 hover-lift">
                    <Icon className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-semibold text-lg mb-2 text-foreground">{cert.title}</h3>
                    <p className="text-sm text-accent font-medium">{cert.platform}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary">Core Competencies</h2>

            <div className="space-y-8">
              {[
                {
                  category: 'Finance & Market Analysis',
                  skills: ['Indian Stock Market Dynamics', 'Technical Analysis', 'Equity Portfolio Management', 'Mutual Fund SIPs'],
                  level: 85,
                },
                {
                  category: 'Emerging Technologies',
                  skills: ['Artificial Intelligence', 'Agentic AI', 'Claude Models', 'EV Sector Infrastructure', 'CAFE-III Norms'],
                  level: 80,
                },
                {
                  category: 'Analytical Skills',
                  skills: ['Data Analysis', 'Competitive Exam Preparation', 'Historical & Geographical Research', 'Constitutional Studies'],
                  level: 85,
                },
                {
                  category: 'Discipline & Endurance',
                  skills: ['Marathon Running (25km+)', 'Structured Training', 'Physical Conditioning', 'Mental Resilience'],
                  level: 90,
                },
              ].map((skillGroup, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-foreground">{skillGroup.category}</h3>
                    <span className="text-sm font-medium text-primary">{skillGroup.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 mb-4 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary via-secondary to-accent h-full rounded-full transition-all duration-1000"
                      style={{ width: `${skillGroup.level}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.skills.map((skill, sidx) => (
                      <span key={sidx} className="px-3 py-1 bg-accent/20 text-accent text-sm rounded-full border border-accent/30">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section id="interests" className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary">Projects & Interests</h2>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Financial Strategy & Equity Research',
                  description: 'Independent analysis of large-cap and mid-cap equities (e.g., Reliance Industries, Tata Power, KPIT Technologies) and active management of investments via Angel One.',
                  icon: TrendingUp,
                },
                {
                  title: 'Technology Trend Forecasting',
                  description: 'Monitoring advancements in AI capabilities and the transition toward green energy in the automotive sector.',
                  icon: Zap,
                },
                {
                  title: 'Athletics & Fitness',
                  description: 'Dedicated marathon training and strength conditioning, maintaining peak physical performance and mental resilience.',
                  icon: Trophy,
                },
              ].map((interest, idx) => {
                const Icon = interest.icon;
                return (
                  <Card key={idx} className="p-8 bg-background border-primary/20 hover-lift">
                    <Icon className="w-10 h-10 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{interest.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{interest.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={contactFormRef} className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-primary">Get in Touch</h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              I'd love to hear from you. Whether it's about forestry, finance, technology, or athletics, feel free to reach out.
            </p>

            <Card className="p-8 md:p-12 bg-muted/50 border-accent/20">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Your Name</label>
                  <Input
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-background border-border focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Your Email</label>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-background border-border focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <Textarea
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-background border-border focus:border-primary min-h-32 resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-muted/50 border-t border-border">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-muted-foreground mb-4">
              © 2026 Vaishak H N. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Beat Forest Officer | Karnataka Forest Department | Mandya, Karnataka, India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
