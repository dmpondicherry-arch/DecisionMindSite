import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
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
  Github,
  Zap,
  Target,
  Layers,
  Building2,
  Cpu,
  Factory,
  ShoppingCart,
  Heart,
  Briefcase,
  TrendingUp,
  BarChart3
} from "lucide-react";
import logoImage from "@assets/image_1756461997493.png";

// Animated Counter Component
const AnimatedCounter = ({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref);

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroRef = useRef(null);
  
  // Parallax effects
  const yBg = useTransform(scrollY, [0, 500], [0, 150]);
  const yText = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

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
      description: "Multi-source ingestion with real-time pipelines and seamless integrations.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: MoveHorizontal,
      title: "Data Transformation & ETL/ELT",
      description: "Automated pipelines with AI-powered wrangling and schema evolution.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Data Quality & Governance",
      description: "Advanced monitoring, anomaly detection, and metadata tracking.",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: Eye,
      title: "Data Observability & Reliability",
      description: "AI-driven analysis with self-healing pipelines and optimization.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: CloudUpload,
      title: "Data Migration & Modernization",
      description: "Legacy to cloud migration with AI-assisted transformation.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Bot,
      title: "AI/ML DataOps Enablement",
      description: "Feature store management, MLOps integration, and drift detection.",
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: Lock,
      title: "Security, Compliance & Governance",
      description: "Data masking, role-based security, and compliance automation.",
      color: "from-emerald-500 to-green-500"
    },
    {
      icon: Settings,
      title: "DataOps Automation & CI/CD",
      description: "Infrastructure as Code with version control and deployment.",
      color: "from-violet-500 to-purple-500"
    },
    {
      icon: PlusCircle,
      title: "Value-Added Services",
      description: "Data catalog, knowledge graphs, and chatbot analytics.",
      color: "from-amber-500 to-orange-500"
    }
  ];

  const whyChooseUsFeatures = [
    {
      icon: Infinity,
      title: "End-to-End DataOps Expertise",
      description: "Complete data lifecycle management with proven methodologies.",
      stat: "300+",
      statLabel: "Projects Delivered"
    },
    {
      icon: Brain,
      title: "AI-Powered Automation",
      description: "Intelligent automation reducing manual effort by 80%.",
      stat: "80%",
      statLabel: "Effort Reduction"
    },
    {
      icon: Cloud,
      title: "Cloud & Multi-Platform Support",
      description: "Seamless integration across all major cloud platforms.",
      stat: "99.9%",
      statLabel: "Uptime Guarantee"
    },
    {
      icon: Gauge,
      title: "Faster Time to Insights",
      description: "Accelerated analytics delivery with pre-built accelerators.",
      stat: "60%",
      statLabel: "Faster Delivery"
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      y: -12,
      scale: 1.02,
      rotateX: 5,
      rotateY: 5,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'navbar-blur border-b border-border' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <img src={logoImage} alt="Decision Minds" className="h-10 w-auto" />
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {["Home", "Offerings", "Why Us", "Contact"].map((item, index) => (
                <motion.button
                  key={item}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => scrollToSection(item === 'Why Us' ? 'why-choose-us' : item.toLowerCase().replace(' ', '-'))}
                  className={`${isScrolled ? 'text-muted-foreground' : 'text-white'} hover:text-primary transition-colors font-medium`}
                  data-testid={`nav-${item.toLowerCase().replace(' ', '-')}`}
                >
                  {item}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <Button 
                  onClick={() => scrollToSection('contact')} 
                  className="cta-glow bg-gradient-to-r from-primary to-purple-600 text-white hover:from-primary/90 hover:to-purple-600/90"
                  data-testid="button-get-started-nav"
                >
                  Get Started
                </Button>
              </motion.div>
            </div>
            
            {/* Mobile Menu Button */}
            <motion.button 
              whileTap={{ scale: 0.95 }}
              className="md:hidden text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu className="h-6 w-6" />
            </motion.button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4 space-y-4 bg-card/95 backdrop-blur-md rounded-lg p-4 border border-border"
            >
              {["Home", "Offerings", "Why Us", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item === 'Why Us' ? 'why-choose-us' : item.toLowerCase().replace(' ', '-'))}
                  className="block w-full text-left text-muted-foreground hover:text-primary transition-colors"
                  data-testid={`mobile-nav-${item.toLowerCase().replace(' ', '-')}`}
                >
                  {item}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')} 
                className="w-full bg-gradient-to-r from-primary to-purple-600 text-white"
                data-testid="button-get-started-mobile"
              >
                Get Started
              </Button>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" ref={heroRef} className="relative min-h-screen flex items-center justify-center hero-gradient">
        {/* Enhanced animated background elements */}
        <motion.div style={{ y: yBg }} className="absolute inset-0">
          <div className="floating-particles">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="particle" />
            ))}
          </div>
          <div className="data-lines opacity-30"></div>
          <div className="data-wave"></div>
          
          {/* Additional animated elements */}
          <motion.div 
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{
              duration: 8,
              repeat: 999999,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 left-1/3 w-1 h-20 bg-gradient-to-b from-white/50 to-transparent"
          ></motion.div>
          
          <motion.div 
            animate={{
              x: [0, -80, 0],
              y: [0, 30, 0],
              opacity: [0.2, 0.6, 0.2]
            }}
            transition={{
              duration: 6,
              repeat: 999999,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-1/4 right-1/4 w-1 h-16 bg-gradient-to-t from-blue-300/50 to-transparent"
          ></motion.div>
        </motion.div>
        
        <div className="absolute inset-0 bg-black/10"></div>
        
        {/* Enhanced floating animated icons */}
        <motion.div 
          animate={{ 
            y: [0, -25, 0],
            rotate: [0, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 5,
            repeat: 999999,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-br from-white/30 to-cyan-500/30 rounded-full flex items-center justify-center backdrop-blur-sm"
        >
          <ChartLine className="h-8 w-8 text-white" />
        </motion.div>
        
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -10, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{ 
            duration: 4,
            repeat: 999999,
            ease: "easeInOut",
            delay: 1.5
          }}
          className="absolute top-32 right-20 w-20 h-20 bg-gradient-to-br from-white/25 to-purple-500/25 rounded-xl flex items-center justify-center backdrop-blur-sm"
        >
          <Database className="h-10 w-10 text-white" />
        </motion.div>
        
        <motion.div 
          animate={{ 
            y: [0, -15, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 360, 720]
          }}
          transition={{ 
            duration: 8,
            repeat: 999999,
            ease: "easeInOut",
            delay: 0.5
          }}
          className="absolute bottom-32 left-20 w-12 h-12 bg-gradient-to-br from-white/35 to-blue-400/35 rounded-lg flex items-center justify-center backdrop-blur-sm"
        >
          <Settings className="h-6 w-6 text-white" />
        </motion.div>
        
        {/* Additional floating elements for more vibrant effect */}
        <motion.div 
          animate={{ 
            x: [0, 30, 0],
            y: [0, -20, 0],
            opacity: [0.2, 0.6, 0.2]
          }}
          transition={{ 
            duration: 6,
            repeat: 999999,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-20 right-1/3 w-8 h-8 bg-gradient-to-br from-yellow-400/40 to-orange-500/40 rounded-full flex items-center justify-center"
        >
          <Zap className="h-4 w-4 text-white" />
        </motion.div>
        
        <motion.div 
          animate={{ 
            x: [0, -40, 0],
            y: [0, 25, 0],
            opacity: [0.3, 0.7, 0.3]
          }}
          transition={{ 
            duration: 7,
            repeat: 999999,
            ease: "easeInOut",
            delay: 3
          }}
          className="absolute top-1/3 right-10 w-6 h-6 bg-gradient-to-br from-green-400/40 to-teal-500/40 rounded-full flex items-center justify-center"
        >
          <Target className="h-3 w-3 text-white" />
        </motion.div>
        
        <motion.div style={{ y: yText, opacity }} className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Transform Your Data Journey with{' '}
            <motion.span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{
                duration: 3,
                repeat: 999999,
                ease: "easeInOut"
              }}
            >
              Intelligent DataOps
            </motion.span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            From ingestion to analytics, we deliver automation, reliability, and AI-powered intelligence for your enterprise data.
          </motion.p>
          
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                className="cta-glow bg-white text-primary hover:bg-gray-100 transition-all shadow-xl px-8 py-4 text-lg font-semibold"
                onClick={() => scrollToSection('contact')}
                data-testid="button-get-started-hero"
              >
                <Download className="mr-2 h-5 w-5" />
                Get Started
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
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
            </motion.div>
          </motion.div>
          
          {/* Animated Stats */}
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto"
          >
            {[
              { value: 300, suffix: "+", label: "Successful Deployments" },
              { value: 50, suffix: "+", label: "Enterprise Clients" },
              { value: 99.9, suffix: "%", label: "Pipeline Reliability" }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.05 }}
                className="text-center"
                data-testid={`stat-${index}`}
              >
                <div className="text-4xl font-bold text-white mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-blue-200">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Industries We Serve Section */}
      <section className="py-16 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.h2 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold gradient-text mb-4"
            >
              Industries We Serve
            </motion.h2>
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Delivering tailored DataOps solutions across diverse industry verticals
            </motion.p>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {[
              { icon: Briefcase, name: "Financial", color: "from-blue-500 to-cyan-500" },
              { icon: Cpu, name: "Technology", color: "from-purple-500 to-pink-500" },
              { icon: Factory, name: "Manufacturing", color: "from-green-500 to-teal-500" },
              { icon: Zap, name: "Semiconductors", color: "from-orange-500 to-red-500" },
              { icon: ShoppingCart, name: "Retail", color: "from-indigo-500 to-purple-500" },
              { icon: Heart, name: "Healthcare", color: "from-pink-500 to-rose-500" }
            ].map((industry, index) => {
              const IconComponent = industry.icon;
              return (
                <motion.div 
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="text-center group"
                  data-testid={`industry-${index}`}
                >
                  <motion.div 
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className={`w-16 h-16 bg-gradient-to-br ${industry.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-all duration-300`}
                  >
                    <IconComponent className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                    {industry.name}
                  </h3>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Tagline Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 bg-card"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h2 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold gradient-text mb-4"
          >
            Empowering Businesses with Intelligent DataOps
          </motion.h2>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            We bridge the gap between raw data and actionable insights through intelligent automation, 
            scalable architecture, and AI-powered optimization.
          </motion.p>
        </div>
      </motion.section>

      {/* Advanced Analytics & Visualization Highlight Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-purple-600/10 to-blue-600/10 relative overflow-hidden">
        <div className="absolute inset-0 data-lines opacity-5"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content Side */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.h2 
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold gradient-text mb-6"
              >
                Advanced Analytics & Visualization
              </motion.h2>
              <motion.p 
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-xl text-muted-foreground mb-8 leading-relaxed"
              >
                Real-time dashboards, self-service analytics, and predictive insights that transform raw data into actionable business intelligence.
              </motion.p>
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
              >
                {[
                  { icon: BarChart3, title: "Real-time Dashboards", desc: "Live data visualization" },
                  { icon: TrendingUp, title: "Predictive Analytics", desc: "AI-powered forecasting" },
                  { icon: Eye, title: "Self-service Analytics", desc: "Intuitive exploration" },
                  { icon: Target, title: "Business Intelligence", desc: "Actionable insights" }
                ].map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{feature.title}</div>
                        <div className="text-sm text-muted-foreground">{feature.desc}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                viewport={{ once: true }}
              >
                <Button className="cta-glow bg-gradient-to-r from-primary to-purple-600 text-white hover:from-primary/90 hover:to-purple-600/90" data-testid="button-learn-analytics">
                  <BarChart className="mr-2 h-5 w-5" />
                  Explore Analytics Solutions
                </Button>
              </motion.div>
            </motion.div>

            {/* Dashboard Mockup Side */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.02, rotateY: 5 }}
                transition={{ duration: 0.3 }}
                className="relative bg-gradient-to-br from-card to-card/80 rounded-2xl p-8 shadow-2xl border border-border/50 backdrop-blur-sm"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-purple-600/10 rounded-2xl"></div>
                <img 
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDQwMCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjUwIiBmaWxsPSIjMGYxNDI5IiByeD0iMTIiLz4KPHJlY3QgeD0iMjAiIHk9IjIwIiB3aWR0aD0iMzYwIiBoZWlnaHQ9IjIxMCIgZmlsbD0iIzFmMjkzNyIgcng9IjgiLz4KPHJlY3QgeD0iNDAiIHk9IjQwIiB3aWR0aD0iMTUwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjMzc0MTUxIiByeD0iNCIvPgo8cGF0aCBkPSJNNjAgMTAwTDkwIDgwTDEyMCA5MEwxNTAgNzBMMTgwIDkwIiBzdHJva2U9IiMzYjgyZjYiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIyODAiIGN5PSI4MCIgcj0iMzAiIHN0cm9rZT0iIzM5OGZmMSIgc3Ryb2tlLXdpZHRoPSI0IiBmaWxsPSJub25lIi8+Cjx0ZXh0IHg9IjI4MCIgeT0iODQiIGZpbGw9IiNmZmZmZmYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+OTkuOSU8L3RleHQ+CjxyZWN0IHg9IjQwIiB5PSIxNDAiIHdpZHRoPSI4MCIgaGVpZ2h0PSI2MCIgZmlsbD0iIzM5OGZmMSIgcng9IjQiLz4KPHJlY3QgeD0iMTQwIiB5PSIxNjAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MCIgZmlsbD0iIzhmYzNmNyIgcng9IjQiLz4KPHJlY3QgeD0iMjIwIiB5PSIxMzAiIHdpZHRoPSI3MCIgaGVpZ2h0PSI3MCIgZmlsbD0iIzYzNjZmMSIgcng9IjQiLz4KPHRleHQgeD0iNjAiIHk9IjIyNSIgZmlsbD0iI2ZmZmZmZiIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEwIj5EYXRhIFBpcGVsaW5lPC90ZXh0Pgo8dGV4dCB4PSIyODAiIHk9IjEzMCIgZmlsbD0iI2ZmZmZmZiIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEwIj5VcHRpbWU8L3RleHQ+Cjx0ZXh0IHg9IjE5MCIgeT0iNTAiIGZpbGw9IiNmZmZmZmYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiPkFuYWx5dGljcyBEYXNoYm9hcmQ8L3RleHQ+Cjwvc3ZnPgo=" 
                  alt="Analytics Dashboard"
                  className="w-full h-auto rounded-lg relative z-10"
                />
                
                {/* Animated overlay elements */}
                <motion.div 
                  animate={{ 
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: 999999,
                    ease: "easeInOut"
                  }}
                  className="absolute top-12 left-12 w-3 h-3 bg-green-500 rounded-full"
                ></motion.div>
                <motion.div 
                  animate={{ 
                    opacity: [0.3, 0.8, 0.3],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: 999999,
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="absolute top-16 right-16 w-2 h-2 bg-blue-500 rounded-full"
                ></motion.div>
                <motion.div 
                  animate={{ 
                    opacity: [0.4, 0.9, 0.4]
                  }}
                  transition={{ 
                    duration: 2.5,
                    repeat: 999999,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                  className="absolute bottom-16 left-20 w-4 h-4 bg-purple-500 rounded-full"
                ></motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Offerings Section */}
      <section id="offerings" className="py-20 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 data-lines opacity-5"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold gradient-text mb-6"
            >
              Our Offerings
            </motion.h2>
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl text-muted-foreground max-w-3xl mx-auto"
            >
              Comprehensive DataOps solutions designed to accelerate your data transformation journey
            </motion.p>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {offerings.map((offering, index) => {
              const IconComponent = offering.icon;
              return (
                <motion.div key={index} variants={itemVariants}>
                  <motion.div
                    variants={cardVariants}
                    whileHover="hover"
                    className="h-full"
                  >
                    <Card className="card-glow border border-border bg-card h-full group" data-testid={`card-offering-${index}`}>
                      <CardContent className="p-8 h-full flex flex-col">
                        <motion.div 
                          whileHover={{ rotate: [0, -10, 10, 0] }}
                          transition={{ duration: 0.5 }}
                          className={`w-16 h-16 bg-gradient-to-br ${offering.color} rounded-xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-all duration-300`}
                        >
                          <IconComponent className="h-8 w-8 text-white" />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-card-foreground mb-4 group-hover:text-primary transition-colors">
                          {offering.title}
                        </h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                          {offering.description}
                        </p>
                        <motion.div 
                          whileHover={{ x: 5 }}
                          className="flex items-center text-primary font-semibold cursor-pointer group-hover:text-purple-600 transition-colors"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </motion.div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="py-20 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-600/5"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold gradient-text mb-6"
            >
              Why Choose Decision Minds
            </motion.h2>
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl text-muted-foreground max-w-3xl mx-auto"
            >
              We combine deep technical expertise with proven business results to deliver DataOps solutions that drive real value.
            </motion.p>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          >
            {whyChooseUsFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div 
                  key={index} 
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="text-center group"
                  data-testid={`feature-${index}`}
                >
                  <motion.div 
                    whileHover={{ 
                      scale: 1.1,
                      rotate: [0, -5, 5, 0]
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-20 h-20 bg-gradient-to-br from-primary to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-2xl transition-all duration-300 relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-purple-600 rounded-2xl opacity-20"></div>
                    <IconComponent className="h-10 w-10 text-white relative z-10" />
                  </motion.div>
                  
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
                    className="text-3xl font-bold gradient-text mb-2"
                  >
                    <AnimatedCounter 
                      end={parseFloat(feature.stat.replace(/[^0-9.]/g, ''))} 
                      suffix={feature.stat.includes('%') ? '%' : '+'} 
                    />
                  </motion.div>
                  <div className="text-sm text-muted-foreground mb-4">{feature.statLabel}</div>
                  
                  <h3 className="text-xl font-bold text-card-foreground mb-4 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Additional Benefits */}
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-muted/50 to-muted/30 rounded-3xl p-12 backdrop-blur-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-primary/20 to-purple-600/20 rounded-2xl p-8 h-80 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 data-lines opacity-10"></div>
                  <div className="text-center relative z-10">
                    <motion.div
                      animate={{ 
                        rotateY: [0, 360],
                      }}
                      transition={{
                        duration: 8,
                        repeat: 999999,
                        ease: "linear"
                      }}
                    >
                      <Server className="h-24 w-24 text-primary mx-auto mb-4" />
                    </motion.div>
                    <div className="text-2xl font-bold gradient-text mb-2">Enterprise-Grade Infrastructure</div>
                    <div className="text-muted-foreground">ISO 27001 & SOC 2 Certified</div>
                  </div>
                </div>
              </motion.div>
              
              <div>
                <motion.h3 
                  initial={{ x: 50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-3xl font-bold gradient-text mb-6"
                >
                  Proven Track Record
                </motion.h3>
                <div className="space-y-6">
                  {[
                    { title: "300+ Successful Deployments", desc: "Across Fortune 500 companies and enterprise clients" },
                    { title: "99.9% Pipeline Reliability", desc: "Self-healing systems with automated monitoring" },
                    { title: "24/7 Expert Support", desc: "Global team ensuring continuous operations" }
                  ].map((benefit, index) => (
                    <motion.div 
                      key={index}
                      initial={{ x: 50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 10 }}
                      className="flex items-start space-x-4 group"
                      data-testid={`benefit-${index}`}
                    >
                      <motion.div 
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.3 }}
                        className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:shadow-lg"
                      >
                        <Check className="h-5 w-5 text-white" />
                      </motion.div>
                      <div>
                        <div className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                          {benefit.title}
                        </div>
                        <div className="text-muted-foreground">{benefit.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Call to Action Section */}
      <section id="contact" className="py-20 relative overflow-hidden">
        {/* Multi-layered gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-600 to-blue-800"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10"></div>
        <div className="absolute inset-0 data-lines opacity-10"></div>
        
        {/* Enhanced animated background elements */}
        <motion.div 
          animate={{ 
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.7, 0.2],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 6,
            repeat: 999999,
            ease: "easeInOut"
          }}
          className="absolute top-10 left-10 w-40 h-40 bg-gradient-to-br from-white/20 to-cyan-500/20 rounded-full"
        ></motion.div>
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.15, 0.6, 0.15],
            rotate: [0, -120, -240]
          }}
          transition={{ 
            duration: 8,
            repeat: 999999,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-pink-500/20 to-white/20 rounded-full"
        ></motion.div>
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.8, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ 
            duration: 4,
            repeat: 999999,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-1/3 left-1/3 w-20 h-20 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 rounded-full"
        ></motion.div>
        
        {/* Flowing wave effects */}
        <motion.div 
          animate={{
            x: ['-100%', '100%']
          }}
          transition={{
            duration: 10,
            repeat: 999999,
            ease: "linear"
          }}
          className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12"
        ></motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.h2 
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white mb-8"
          >
            Ready to Transform Your{' '}
            <motion.span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{
                duration: 3,
                repeat: 999999,
                ease: "easeInOut"
              }}
            >
              DataOps Journey?
            </motion.span>
          </motion.h2>
          
          <motion.p 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto"
          >
            Join leading enterprises who trust Decision Minds to accelerate their data transformation 
            and unlock the full potential of their data assets.
          </motion.p>
          
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                className="cta-glow bg-white text-primary hover:bg-gray-100 transition-all shadow-2xl px-10 py-4 text-xl font-bold"
                data-testid="button-talk-to-experts"
              >
                <Brain className="mr-3 h-6 w-6" />
                Talk to Our Experts
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary transition-all px-10 py-4 text-xl font-bold"
                data-testid="button-download-case-studies"
              >
                <Download className="mr-3 h-6 w-6" />
                Download Case Studies
              </Button>
            </motion.div>
          </motion.div>
          
          {/* Contact Information */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16"
          >
            {[
              { icon: Mail, title: "Email Us", info: "solutions@decisionminds.com", testId: "contact-email" },
              { icon: Phone, title: "Call Us", info: "+1 (555) 123-4567", testId: "contact-phone" },
              { icon: MapPin, title: "Visit Us", info: "San Francisco, CA", testId: "contact-location" }
            ].map((contact, index) => {
              const IconComponent = contact.icon;
              return (
                <motion.div 
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="text-center group"
                  data-testid={contact.testId}
                >
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-all duration-300"
                  >
                    <IconComponent className="h-8 w-8 text-white" />
                  </motion.div>
                  <div className="text-white font-semibold mb-2">{contact.title}</div>
                  <div className="text-blue-200 group-hover:text-white transition-colors">{contact.info}</div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
          >
            <motion.h3 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-2xl font-bold text-white mb-6"
            >
              Get in Touch
            </motion.h3>
            <form className="space-y-6" data-testid="form-contact">
              <motion.div 
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <Input 
                  placeholder="Your Name" 
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white/50"
                  data-testid="input-name"
                />
                <Input 
                  type="email" 
                  placeholder="Your Email" 
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white/50"
                  data-testid="input-email"
                />
              </motion.div>
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <Input 
                  placeholder="Company Name" 
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white/50"
                  data-testid="input-company"
                />
              </motion.div>
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <Textarea 
                  placeholder="Tell us about your DataOps challenges..." 
                  rows={4}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white/50"
                  data-testid="textarea-message"
                />
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 1, type: "spring" }}
              >
                <Button 
                  type="submit" 
                  size="lg" 
                  className="cta-glow w-full bg-white text-primary hover:bg-gray-100 transition-all"
                  data-testid="button-send-message"
                >
                  Send Message
                </Button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-card border-t border-border py-16 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center">
                  <Brain className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold gradient-text">Decision Minds</span>
              </div>
              <p className="text-muted-foreground">
                Empowering businesses with intelligent DataOps solutions and AI-powered automation.
              </p>
              <div className="flex space-x-4">
                {[Linkedin, Twitter, Github].map((Icon, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            {[
              { title: "Solutions", items: ["Data Integration", "Analytics", "AI/ML", "Migration"] },
              { title: "Company", items: ["About", "Careers", "Partners", "News"] },
              { title: "Support", items: ["Documentation", "Help Center", "Contact", "Status"] }
            ].map((column, index) => (
              <motion.div 
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <h4 className="font-semibold text-card-foreground">{column.title}</h4>
                <ul className="space-y-2">
                  {column.items.map((item, itemIndex) => (
                    <motion.li 
                      key={itemIndex}
                      whileHover={{ x: 5 }}
                      className="text-muted-foreground hover:text-primary cursor-pointer transition-colors"
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="border-t border-border mt-12 pt-8 text-center text-muted-foreground"
          >
            <p>&copy; 2025 Decision Minds. All rights reserved.</p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}