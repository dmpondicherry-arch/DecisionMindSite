import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Brain, 
  Download, 
  ArrowRight, 
  ChartLine, 
  Database, 
  Settings, 
  Shield, 
  Eye, 
  CloudUpload, 
  BarChart, 
  Bot, 
  Lock, 
  Menu,
  MoveHorizontal,
  PlusCircle,
  Infinity,
  Cloud,
  Gauge,
  Check,
  Server,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Github
} from "lucide-react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const offerings = [
    {
      icon: Download,
      title: "Data Ingestion & Integration",
      description: "Multi-source ingestion (databases, APIs, logs, IoT, Kafka, cloud storage), real-time pipelines (Kafka, Spark, Flink), CDC sync, third-party integrations (Salesforce, ERP, SAP, Shopify)."
    },
    {
      icon: MoveHorizontal,
      title: "Data Transformation & ETL/ELT",
      description: "Automated pipelines (Databricks, Snowflake, Airflow), auto-remediation for failures, AI-powered data wrangling, schema evolution handling."
    },
    {
      icon: Shield,
      title: "Data Quality & Governance",
      description: "Data quality monitoring, anomaly detection, rules engine validation, duplicate/error handling, metadata & lineage tracking."
    },
    {
      icon: Eye,
      title: "Data Observability & Reliability",
      description: "Observability dashboards, AI-driven root cause analysis, self-healing pipelines, cost optimization."
    },
    {
      icon: CloudUpload,
      title: "Data Migration & Modernization",
      description: "Legacy to cloud migration, AI-assisted migration, lake → lakehouse transformation, multi-cloud migration."
    },
    {
      icon: BarChart,
      title: "Advanced Analytics & Visualization",
      description: "BI dashboards (Power BI, Tableau, Looker), self-service analytics, real-time dashboards, predictive analytics."
    },
    {
      icon: Bot,
      title: "AI/ML DataOps Enablement",
      description: "Feature store management, MLOps integration, data drift detection, AI-powered data cleaning."
    },
    {
      icon: Lock,
      title: "Security, Compliance & Governance",
      description: "Data masking/anonymization, role-based security, audit trails, compliance automation (GDPR, HIPAA)."
    },
    {
      icon: Settings,
      title: "DataOps Automation & CI/CD",
      description: "CI/CD pipelines, Infrastructure as Code (Terraform, Kubernetes), data version control, blue/green deployment."
    },
    {
      icon: PlusCircle,
      title: "Value-Added Services",
      description: "Data catalog & discovery, knowledge graphs, chatbot-powered analytics, Cloud FinOps optimization."
    }
  ];

  const whyChooseUsFeatures = [
    {
      icon: Infinity,
      title: "End-to-End DataOps Expertise",
      description: "Complete data lifecycle management from ingestion to insights with proven methodologies and best practices."
    },
    {
      icon: Brain,
      title: "AI-Powered Automation",
      description: "Intelligent automation reduces manual effort by 80% while improving data quality and pipeline reliability."
    },
    {
      icon: Cloud,
      title: "Cloud & Multi-Platform Support",
      description: "Seamless integration across AWS, Azure, GCP, and hybrid environments with vendor-agnostic architecture."
    },
    {
      icon: Gauge,
      title: "Faster Time to Insights",
      description: "Accelerate analytics delivery by 60% with pre-built accelerators and automated deployment pipelines."
    }
  ];

  const additionalBenefits = [
    {
      title: "300+ Successful Deployments",
      description: "Across Fortune 500 companies and enterprise clients"
    },
    {
      title: "99.9% Pipeline Reliability",
      description: "Self-healing systems with automated monitoring"
    },
    {
      title: "24/7 Expert Support",
      description: "Global team ensuring continuous operations"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'navbar-blur border-b border-border' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Decision Minds</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('home')} 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('offerings')} 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="nav-offerings"
              >
                Offerings
              </button>
              <button 
                onClick={() => scrollToSection('why-choose-us')} 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="nav-why-us"
              >
                Why Us
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="nav-contact"
              >
                Contact
              </button>
              <Button 
                onClick={() => scrollToSection('contact')} 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-get-started-nav"
              >
                Get Started
              </Button>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4 bg-card/95 backdrop-blur-md rounded-lg p-4 border border-border">
              <button 
                onClick={() => scrollToSection('home')} 
                className="block w-full text-left text-muted-foreground hover:text-primary transition-colors"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('offerings')} 
                className="block w-full text-left text-muted-foreground hover:text-primary transition-colors"
                data-testid="mobile-nav-offerings"
              >
                Offerings
              </button>
              <button 
                onClick={() => scrollToSection('why-choose-us')} 
                className="block w-full text-left text-muted-foreground hover:text-primary transition-colors"
                data-testid="mobile-nav-why-us"
              >
                Why Us
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="block w-full text-left text-muted-foreground hover:text-primary transition-colors"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
              <Button 
                onClick={() => scrollToSection('contact')} 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-get-started-mobile"
              >
                Get Started
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center hero-gradient">
        <div className="absolute inset-0 bg-black/10"></div>
        
        {/* Floating data visualization elements */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
          <ChartLine className="h-8 w-8 text-white" />
        </div>
        <div className="absolute top-32 right-20 w-20 h-20 bg-white/15 rounded-xl flex items-center justify-center animate-pulse" style={{ animationDelay: '1s' }}>
          <Database className="h-10 w-10 text-white" />
        </div>
        <div className="absolute bottom-32 left-20 w-12 h-12 bg-white/25 rounded-lg flex items-center justify-center animate-pulse" style={{ animationDelay: '0.5s' }}>
          <Settings className="h-6 w-6 text-white" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Transform Your Data Journey with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
              Intelligent DataOps
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed">
            From ingestion to analytics, we deliver automation, reliability, and AI-powered intelligence for your enterprise data.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-gray-100 transition-all shadow-xl px-8 py-4 text-lg font-semibold"
              onClick={() => scrollToSection('contact')}
              data-testid="button-get-started-hero"
            >
              <Download className="mr-2 h-5 w-5" />
              Get Started
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary transition-all px-8 py-4 text-lg font-semibold"
              onClick={() => scrollToSection('contact')}
              data-testid="button-contact-us-hero"
            >
              <Phone className="mr-2 h-5 w-5" />
              Contact Us
            </Button>
          </div>
          
          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto">
            <div className="text-center" data-testid="stat-deployments">
              <div className="text-4xl font-bold text-white mb-2">300+</div>
              <div className="text-blue-200">Successful Deployments</div>
            </div>
            <div className="text-center" data-testid="stat-clients">
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-blue-200">Enterprise Clients</div>
            </div>
            <div className="text-center" data-testid="stat-reliability">
              <div className="text-4xl font-bold text-white mb-2">99.9%</div>
              <div className="text-blue-200">Pipeline Reliability</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tagline Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Empowering Businesses with End-to-End DataOps Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We bridge the gap between raw data and actionable insights through intelligent automation, 
            scalable architecture, and AI-powered optimization.
          </p>
        </div>
      </section>

      {/* Our Offerings Section */}
      <section id="offerings" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Offerings</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive DataOps solutions designed to accelerate your data transformation journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offerings.map((offering, index) => {
              const IconComponent = offering.icon;
              return (
                <Card key={index} className="card-hover border border-border bg-card" data-testid={`card-offering-${index}`}>
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-4">{offering.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {offering.description}
                    </p>
                    <div className="flex items-center text-primary font-semibold cursor-pointer hover:text-primary/80 transition-colors">
                      <span>Learn More</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Why Choose Decision Minds</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We combine deep technical expertise with proven business results to deliver DataOps solutions that drive real value.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {whyChooseUsFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center group" data-testid={`feature-${index}`}>
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <IconComponent className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Additional Benefits */}
          <div className="bg-muted/50 rounded-3xl p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Infrastructure illustration */}
              <div className="relative">
                <div className="bg-gradient-to-br from-primary/20 to-blue-600/20 rounded-2xl p-8 h-80 flex items-center justify-center">
                  <div className="text-center">
                    <Server className="h-24 w-24 text-primary mx-auto mb-4" />
                    <div className="text-2xl font-bold text-foreground mb-2">Enterprise-Grade Infrastructure</div>
                    <div className="text-muted-foreground">ISO 27001 & SOC 2 Certified</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-6">Proven Track Record</h3>
                <div className="space-y-6">
                  {additionalBenefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-4" data-testid={`benefit-${index}`}>
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-card-foreground">{benefit.title}</div>
                        <div className="text-muted-foreground">{benefit.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="contact" className="py-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
            Ready to Transform Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
              DataOps Journey?
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Join leading enterprises who trust Decision Minds to accelerate their data transformation 
            and unlock the full potential of their data assets.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-gray-100 transition-all shadow-2xl px-10 py-4 text-xl font-bold"
              data-testid="button-talk-to-experts"
            >
              <Brain className="mr-3 h-6 w-6" />
              Talk to Our Experts
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary transition-all px-10 py-4 text-xl font-bold"
              data-testid="button-download-case-studies"
            >
              <Download className="mr-3 h-6 w-6" />
              Download Case Studies
            </Button>
          </div>
          
          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center" data-testid="contact-email">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <div className="text-white font-semibold mb-2">Email Us</div>
              <div className="text-blue-200">solutions@decisionminds.com</div>
            </div>
            
            <div className="text-center" data-testid="contact-phone">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <div className="text-white font-semibold mb-2">Call Us</div>
              <div className="text-blue-200">+1 (555) 123-4567</div>
            </div>
            
            <div className="text-center" data-testid="contact-location">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <div className="text-white font-semibold mb-2">Visit Us</div>
              <div className="text-blue-200">San Francisco, CA</div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto mt-16 bg-white/10 backdrop-blur-md rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
            <form className="space-y-6" data-testid="form-contact">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  placeholder="Your Name" 
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                  data-testid="input-name"
                />
                <Input 
                  type="email" 
                  placeholder="Your Email" 
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                  data-testid="input-email"
                />
              </div>
              <Input 
                placeholder="Company Name" 
                className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                data-testid="input-company"
              />
              <Textarea 
                placeholder="Tell us about your DataOps challenges..." 
                rows={4}
                className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                data-testid="textarea-message"
              />
              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-white text-primary hover:bg-gray-100 transition-all"
                data-testid="button-send-message"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Brain className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold text-foreground">Decision Minds</span>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed max-w-md">
                Empowering businesses with end-to-end DataOps solutions that transform raw data into strategic insights 
                through intelligent automation and AI-powered optimization.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="link-linkedin">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="link-twitter">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="link-github">
                  <Github className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><button onClick={() => scrollToSection('home')} className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-home">Home</button></li>
                <li><button onClick={() => scrollToSection('offerings')} className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-offerings">Offerings</button></li>
                <li><button onClick={() => scrollToSection('why-choose-us')} className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-why-us">Why Us</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-contact">Contact</button></li>
              </ul>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-6">Services</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Data Integration</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Analytics & BI</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">AI/ML Enablement</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Cloud Migration</a></li>
              </ul>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-muted-foreground text-sm mb-4 md:mb-0">
              © 2025 Decision Minds. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
