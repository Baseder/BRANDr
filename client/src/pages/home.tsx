import { motion } from "framer-motion";
import { Code2, Server, Megaphone, ArrowRight, CheckCircle2, Zap, Shield, TrendingUp, MessageCircle, Award, Clock, Handshake, Trophy, Star, Medal, Smartphone, Cpu, Video, HelpCircle, Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { contactFormSchema, type ContactFormData } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

import { Logo } from "@/components/logo";

function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl"
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/">
          <a className="font-display text-xl font-bold tracking-tight hover:opacity-80 transition-opacity" data-testid="link-logo">
            Branderex
          </a>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">
            About Us
          </a>
          <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-services">
            Services
          </a>
          <a href="#vision" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-vision">
            Vision
          </a>
          <a href="#guarantee" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-guarantee">
            Guarantee
          </a>
          <Link href="/ai-systems" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-ai-systems">
            AI Systems
          </Link>
          <Link href="/news" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-news">
            Articles & News
          </Link>
          <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-contact">
            Contact
          </a>
        </div>
        <Button size="sm" asChild data-testid="button-get-started">
          <a href="#contact">Get Started</a>
        </Button>
      </nav>
    </motion.header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-20 overflow-hidden bg-background">
      {/* Massive Background Marquee */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="flex w-fit whitespace-nowrap text-[60rem] md:text-[80rem] lg:text-[100rem] font-black uppercase tracking-tighter text-foreground"
        >
          <div className="flex gap-20 pr-20">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>Branderex.com</span>
            ))}
          </div>
          <div className="flex gap-20 pr-20">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>Branderex.com</span>
            ))}
          </div>
        </motion.div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="space-y-8"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-card/80 backdrop-blur-md border border-border text-sm text-muted-foreground font-medium" data-testid="badge-established">
            <Zap className="w-4 h-4 text-primary" />
            Powering Digital Excellence Since 2014
          </motion.div>
          
          <motion.h1 
            variants={fadeInUp}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-foreground"
            data-testid="text-hero-headline"
          >
            Structural Integrity.
            <br />
            <span className="text-primary">Algorithmic Performance.</span>
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp}
            className="max-w-xl mx-auto text-sm md:text-base text-foreground font-[950] leading-relaxed"
            data-testid="text-hero-subheadline"
          >
            Since 2014, Branderex has engineered high-performance digital ecosystems that satisfy both search engines and human users.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="min-w-[180px] backdrop-blur-md bg-purple-600 border-purple-600 text-white" asChild data-testid="button-hero-start">
              <a href="#contact">
                Start a Project
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="min-w-[180px]" asChild data-testid="button-hero-learn">
              <a href="#services">Learn More</a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutUs() {
  return (
    <section id="about" className="py-32 md:py-48 bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-card border border-border text-sm text-muted-foreground">
              <Zap className="w-4 h-4 text-primary" />
              About Us
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]" data-testid="text-about-title">
              <span className="text-[#a855f7] font-black text-6xl md:text-7xl lg:text-8xl block mb-2">Branderex:</span> A Decade of<br />
              <span className="text-primary">Digital Excellence</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-about-description">
              Founded in 2014, Branderex emerged from a simple belief: digital success requires more than just great design. It demands structural integrity, algorithmic understanding, and unwavering commitment to results.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Over the past decade, we've partnered with businesses across industries to build digital ecosystems that not only look exceptional but perform at the highest level. Our team combines technical expertise with creative vision to deliver solutions that drive real growth.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-sm">Founded in 2014</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-sm">500+ Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-sm">Global Clients</span>
              </div>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <Card className="p-6 bg-card border-border" data-testid="card-about-stat-1">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">10+</div>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </Card>
            <Card className="p-6 bg-card border-border" data-testid="card-about-stat-2">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">500+</div>
              <p className="text-sm text-muted-foreground">Projects Completed</p>
            </Card>
            <Card className="p-6 bg-card border-border" data-testid="card-about-stat-3">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">50+</div>
              <p className="text-sm text-muted-foreground">Team Members</p>
            </Card>
            <Card className="p-6 bg-card border-border" data-testid="card-about-stat-4">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">30+</div>
              <p className="text-sm text-muted-foreground">Countries Served</p>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  const pillars = [
    {
      icon: Code2,
      title: "Development",
      description: "Custom-engineered solutions built with modern frameworks and best practices. Clean architecture that scales with your business.",
      features: ["Modern Tech Stack", "Scalable Architecture", "Performance Optimized"]
    },
    {
      icon: Server,
      title: "Hosting",
      description: "Enterprise-grade infrastructure with 99.99% uptime. Secure, fast, and reliable hosting solutions for any scale.",
      features: ["99.99% Uptime", "Global CDN", "Auto-scaling"]
    },
    {
      icon: Megaphone,
      title: "Promotion",
      description: "Native promotion through semantic hierarchy and keyword-driven architecture. Organic growth that compounds.",
      features: ["SEO Optimization", "Semantic Structure", "Content Strategy"]
    },
    {
      icon: Smartphone,
      title: "Mobile App",
      description: "Native and cross-platform mobile experiences coming soon. High-performance apps for iOS and Android.",
      comingSoon: true,
      features: ["iOS & Android", "Native Performance", "User-Centric Design"]
    },
    {
      icon: Cpu,
      title: "AI Systems",
      description: "Custom AI solutions and LLM integrations coming soon. Intelligent automation for your business processes.",
      comingSoon: true,
      features: ["LLM Integration", "Predictive Analytics", "Process Automation"]
    },
    {
      icon: Video,
      title: "Video Generation",
      description: "Automated video production and synthetic media coming soon. Scalable video content for modern marketing.",
      comingSoon: true,
      features: ["Synthetic Media", "Auto-Video Production", "Scale Content"]
    }
  ];

  return (
    <section id="services" className="py-32 md:py-48 bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Future-proof digital solutions, engineered for excellence.
          </p>
        </motion.div>

        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {pillars.map((pillar, index) => (
            <motion.div key={pillar.title} variants={fadeInUp}>
              <Card className="p-8 h-full bg-card border-border hover-elevate transition-all duration-300 relative overflow-hidden" data-testid={`card-pillar-${index}`}>
                {pillar.comingSoon && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2 py-1 bg-purple-600/10 border border-purple-600/20 rounded-sm">
                    <HelpCircle className="w-3 h-3 text-purple-400" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">Coming Soon</span>
                  </div>
                )}
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center mb-6">
                  <pillar.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3" data-testid={`text-pillar-title-${index}`}>
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {pillar.description}
                </p>
                <ul className="space-y-3">
                  {pillar.features.map((feature, featureIndex) => (
                    <li key={feature} className="flex items-center gap-3 text-sm" data-testid={`feature-${pillar.title.toLowerCase().replace(/\s+/g, '-')}-${featureIndex}`}>
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 flex justify-center"
        >
          <Button 
            size="lg" 
            className="min-w-[140px] px-8 py-6 text-xl font-black bg-purple-600 border-purple-600 text-white hover-elevate active-elevate-2 transition-all duration-300" 
            asChild 
            data-testid="button-services-cta"
          >
            <a href="#contact">GET IT</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function Vision() {
  return (
    <section id="vision" className="py-32 md:py-48">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-card border border-border text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-primary" />
              Our Vision
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-[1.15]" data-testid="text-vision-title">
              Functionality and Clarity.<br />
              <span className="text-muted-foreground">Built for Algorithms,</span><br />
              Designed for People.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-vision-description">
              Our priorities: Functionality and Clarity. We care about algorithms! For native promotion, we believe structural integrity and keyword placement are paramount. We balance this with "Information Comfort"—ensuring your clients understand your value and convert at high speed.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button className="bg-purple-600 border-purple-600 text-white" asChild data-testid="button-vision-cta">
                <a href="#contact">
                  Discuss Your Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="p-6 bg-card border-border" data-testid="card-vision-stat-1">
                <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">10+</div>
                <p className="text-sm text-muted-foreground">Years of Excellence</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="p-6 bg-card border-border" data-testid="card-vision-stat-2">
                <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">100%</div>
                <p className="text-sm text-muted-foreground">Client Satisfaction</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="p-6 bg-card border-border" data-testid="card-vision-stat-3">
                <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">500+</div>
                <p className="text-sm text-muted-foreground">Projects Delivered</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="p-6 bg-card border-border" data-testid="card-vision-stat-4">
                <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">24/7</div>
                <p className="text-sm text-muted-foreground">Support Available</p>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TrustBar() {
  const trustItems = [
    { icon: Shield, text: "Established 2014" },
    { icon: CheckCircle2, text: "100% Client Success Rate" },
    { icon: TrendingUp, text: "Proven Track Record" },
    { icon: Zap, text: "Fast Delivery" },
  ];

  return (
    <section className="py-12 border-y border-border bg-card/50 relative overflow-hidden">
      {/* Background Marquee - Sized to Section */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="flex w-fit whitespace-nowrap text-[6rem] md:text-[9rem] lg:text-[12rem] font-black uppercase tracking-tighter text-foreground"
        >
          <div className="flex gap-20 pr-20">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>Branderex.com</span>
            ))}
          </div>
          <div className="flex gap-20 pr-20">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>Branderex.com</span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
        >
          {trustItems.map((item, index) => (
            <div key={item.text} className="flex items-center gap-3 text-center" data-testid={`trust-item-${index}`}>
              <div className="p-2 bg-primary/5 border border-primary/10">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm md:text-base font-medium text-muted-foreground">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function GuaranteeSection() {
  const guarantees = [
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Rigorous quality checks. Polished, production-ready solutions."
    },
    {
      icon: Clock,
      title: "Working Until Satisfaction",
      description: "We don't stop until you're fully satisfied. Revisions included."
    },
    {
      icon: Handshake,
      title: "Long-term Partnership",
      description: "Ongoing support. We stand behind our work for the long haul."
    }
  ];

  return (
    <section id="guarantee" className="py-32 md:py-48">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4" data-testid="text-guarantee-title">
            The Branderex <span className="text-primary">Guarantee</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We work until you're satisfied. That's our promise since 2014.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {guarantees.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 bg-card border-border h-full" data-testid={`card-guarantee-${index}`}>
                <div className="p-3 rounded-md bg-primary/10 text-primary w-fit mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12"
        >
          <h3 className="font-display text-xl font-bold text-center mb-6">Awards & Recognition</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 bg-card border-border text-center" data-testid="card-award-home-0">
              <Trophy className="w-10 h-10 text-yellow-400 mx-auto mb-2" />
              <h4 className="font-bold text-xs mb-1">Top Business Partner 2025</h4>
              <p className="text-xs text-muted-foreground">Digital Growth Summit</p>
            </Card>
            <Card className="p-4 bg-card border-border text-center" data-testid="card-award-home-1">
              <Star className="w-10 h-10 text-yellow-400 mx-auto mb-2" />
              <h4 className="font-bold text-xs mb-1">Elite Service Provider</h4>
              <p className="text-xs text-muted-foreground">Global Business Review 2024</p>
            </Card>
            <Card className="p-4 bg-card border-border text-center" data-testid="card-award-home-2">
              <Medal className="w-10 h-10 text-yellow-400 mx-auto mb-2" />
              <h4 className="font-bold text-xs mb-1">Innovation in Analytics</h4>
              <p className="text-xs text-muted-foreground">Tech Leadership Awards 2022</p>
            </Card>
            <Card className="p-4 bg-card border-border text-center" data-testid="card-award-home-3">
              <Award className="w-10 h-10 text-yellow-400 mx-auto mb-2" />
              <h4 className="font-bold text-xs mb-1">Strategic Growth Leader</h4>
              <p className="text-xs text-muted-foreground">Market Excellence 2020</p>
            </Card>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <Button variant="outline" asChild data-testid="button-learn-guarantee">
            <Link href="/guarantee">
              Learn More About Our Guarantee
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function ContactForm() {
  const { toast } = useToast();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      projectType: undefined,
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for your inquiry. We'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <section id="contact" className="py-32 md:py-48 bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-16"
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border text-sm text-muted-foreground">
              <Megaphone className="w-4 h-4 text-primary" />
              Project Inquiry
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black tracking-tight" data-testid="text-contact-title">
              Let's Build Something<br />
              <span className="text-primary">Exceptional</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ready to transform your digital presence? Share your project details and our team will craft a tailored solution for your business.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">Free consultation and project analysis</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">Response within 24 hours</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">No commitment required</span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">Or reach us directly via WhatsApp or Email:</p>
              <div className="flex flex-col gap-3 max-w-[320px]">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="w-full bg-[#25D366]/10 border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20"
                  asChild
                  data-testid="button-whatsapp"
                >
                  <a href="https://wa.me/18482366764" target="_blank" rel="noopener noreferrer">
                    <SiWhatsapp className="w-5 h-5 mr-2" />
                    Chat on WhatsApp
                  </a>
                </Button>

                <Button 
                  variant="outline" 
                  size="lg"
                  className="w-full bg-primary/10 border-primary/30 text-primary hover:bg-primary/20"
                  asChild
                  data-testid="button-email-direct"
                >
                  <a href="mailto:marronic833@gmail.com">
                    <Mail className="w-5 h-5 mr-2" />
                    Email Us Directly
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-8 bg-card border-border" data-testid="card-contact-form">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="John Smith" 
                            {...field} 
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input 
                            type="email" 
                            placeholder="john@company.com" 
                            {...field} 
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input 
                            type="tel" 
                            placeholder="+1 (555) 000-0000" 
                            {...field} 
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="projectType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-project-type">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="development" data-testid="option-development">Development</SelectItem>
                            <SelectItem value="hosting" data-testid="option-hosting">Hosting</SelectItem>
                            <SelectItem value="promotion" data-testid="option-promotion">Promotion</SelectItem>
                            <SelectItem value="other" data-testid="option-other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project Details</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your project goals and requirements..."
                            className="min-h-[120px] resize-none"
                            {...field}
                            data-testid="textarea-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-primary border-primary text-white"
                    disabled={mutation.isPending}
                    data-testid="button-submit"
                  >
                    {mutation.isPending ? "Sending..." : "Discuss Your Project"}
                    {!mutation.isPending && <ArrowRight className="ml-2 w-4 h-4" />}
                  </Button>
                </form>
              </Form>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-bold">Branderex.com</span>
            <span className="text-muted-foreground text-sm">• Powering Digital Excellence Since 2014</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About Us
            </a>
            <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Services
            </a>
            <a href="#vision" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Vision
            </a>
            <a href="#guarantee" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Guarantee
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            &copy; {new Date().getFullYear()} Branderex. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function Marquee() {
  return (
    <div className="py-4 border-y border-border/50 bg-background overflow-hidden flex whitespace-nowrap">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex w-fit whitespace-nowrap text-sm font-bold tracking-widest text-foreground/50 uppercase"
      >
        <div className="flex gap-8 pr-8">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i}>Branderex.com</span>
          ))}
        </div>
        <div className="flex gap-8 pr-8">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i}>Branderex.com</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="py-4 border-y border-border/50 bg-card/20 overflow-hidden select-none pointer-events-none">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="flex w-fit whitespace-nowrap text-xs font-bold uppercase tracking-widest text-muted-foreground/80"
      >
        <div className="flex gap-12 pr-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i}>Branderex.com</span>
          ))}
        </div>
        <div className="flex gap-12 pr-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i}>Branderex.com</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <AboutUs />
        <SectionDivider />
        <Services />
        <SectionDivider />
        <Vision />
        <TrustBar />
        <GuaranteeSection />
        <SectionDivider />
        <ContactForm />
        <SectionDivider />
      </main>
      <Footer />
    </div>
  );
}
