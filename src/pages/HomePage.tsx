import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import {
  Shield,
  BookOpen,
  MessageSquare,
  Zap,
  Scale,
  Users,
  Star,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant AI Guidance",
    desc: "Get structured legal analysis within seconds, powered by advanced AI trained on Indian laws.",
  },
  {
    icon: BookOpen,
    title: "Covers Indian Laws",
    desc: "IPC, CrPC, CPC, Hindu Marriage Act, Consumer Protection Act, and many more.",
  },
  {
    icon: Shield,
    title: "Free & Confidential",
    desc: "Your queries are private. Get unlimited free legal guidance anytime.",
  },
  {
    icon: MessageSquare,
    title: "Simple Explanations",
    desc: "Complex legal concepts explained in plain language anyone can understand.",
  },
  {
    icon: Scale,
    title: "Actionable Advice",
    desc: "Know your rights, recommended steps, and when to contact a professional lawyer.",
  },
  {
    icon: Users,
    title: "For Everyone",
    desc: "Whether you're an individual, business owner, or student — legal clarity for all.",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Small Business Owner, Delhi",
    text: "NyayaGuide helped me understand the GST compliance requirements for my boutique. The explanations were clear and actionable!",
    stars: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "IT Professional, Bangalore",
    text: "I had a property dispute and didn't know where to start. NyayaGuide gave me a complete breakdown of applicable laws and next steps.",
    stars: 5,
  },
  {
    name: "Anita Patel",
    role: "College Student, Mumbai",
    text: "As a law student, this tool is invaluable for quick research and understanding case contexts. Highly recommend!",
    stars: 5,
  },
];

const HomePage = () => (
  <Layout>
    {/* Hero */}
    <section className="hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/50 rounded-full blur-[150px]" />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6 text-sm text-primary-foreground/80">
            <Scale className="h-4 w-4 text-accent" />
            AI-Powered Legal Assistance for India
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
            Get Instant Legal{" "}
            <span className="text-gold-gradient">Guidance</span> in India
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            AI-powered legal assistance for citizens and businesses. Understand your rights, applicable laws, and recommended actions — all in simple language.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/ask">
              <Button variant="hero" size="xl" className="w-full sm:w-auto">
                Ask Your Legal Question
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="hero-outline" size="xl" className="w-full sm:w-auto">
                Learn More
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-primary-foreground/60">
            {["Free to use", "Covers all Indian laws", "Private & secure"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Choose <span className="text-gold-gradient">NyayaGuide</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            India's most comprehensive AI legal guidance platform, designed to make law accessible.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group p-6 rounded-xl bg-card border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="h-12 w-12 rounded-lg gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <f.icon className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-muted-foreground">Three simple steps to legal clarity</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { step: "1", title: "Describe Your Issue", desc: "Type your legal question or describe your situation in your own words." },
            { step: "2", title: "AI Analyzes", desc: "Our AI reviews your query against Indian legal frameworks and precedents." },
            { step: "3", title: "Get Guidance", desc: "Receive a structured response with applicable laws, actions, and recommendations." },
          ].map((s) => (
            <div key={s.step} className="text-center">
              <div className="h-16 w-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-accent-foreground font-sans">
                {s.step}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Trusted by <span className="text-gold-gradient">Thousands</span>
          </h2>
          <p className="text-muted-foreground">See what our users say about NyayaGuide</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 rounded-xl bg-card border border-border">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed italic">"{t.text}"</p>
              <div>
                <p className="font-semibold text-foreground text-sm font-sans">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="hero-gradient py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
          Ready to Get Legal Clarity?
        </h2>
        <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto">
          Ask your legal question now and get AI-powered guidance based on Indian laws.
        </p>
        <Link to="/ask">
          <Button variant="hero" size="xl">
            Ask Your Question Now
            <ArrowRight className="h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default HomePage;
