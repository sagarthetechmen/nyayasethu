import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import courthousePhoto from "@/assets/nyayasetu-courthouse.jpg.asset.json";
import {
  Shield, BookOpen, MessageSquare, Zap, Users, Star, ArrowRight, Scale,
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
    text: "NYAYASETU helped me understand the GST compliance requirements for my boutique. The explanations were clear and actionable!",
    stars: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "IT Professional, Bangalore",
    text: "I had a property dispute and didn't know where to start. NYAYASETU gave me a complete breakdown of applicable laws and next steps.",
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
    <SEO
      title="NYAYASETU — AI Legal Guidance for India | IPC, BNS, CrPC"
      description="Free AI-powered legal guidance on Indian law. Get instant analysis on IPC, BNS, CrPC, property, family, consumer & cyber law for citizens and businesses."
      canonical="https://nyayaguide.in/"
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "LegalService",
          name: "NYAYASETU",
          description: "AI-powered legal guidance platform for Indian citizens and businesses covering IPC, BNS, CrPC, civil, property, family, consumer, labour and cyber law.",
          url: "https://nyayaguide.in",
          areaServed: "IN",
          serviceType: "Legal Information",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "NYAYASETU",
          url: "https://nyayaguide.in",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://nyayaguide.in/ask?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "NYAYASETU",
          url: "https://nyayaguide.in",
          logo: "https://nyayaguide.in/favicon.ico",
        },
      ]}
    />
    {/* Hero */}
    <section className="relative bg-background pt-24 pb-20 md:pt-32 md:pb-28">
      <img
        src={courthousePhoto.url}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 lg:hidden"
      />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:gap-16 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="text-[11px] font-bold tracking-[0.25em] text-accent uppercase">
              Empowering Indian Jurisprudence
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.05] text-foreground tracking-tight">
            Precision Intelligence for the{" "}
            <span className="italic text-accent">Modern Advocate.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            AI-driven legal guidance built for the Indian Penal Code, BNS, and High Court precedents. Accelerate research, automate drafting, and gain strategic insight in seconds.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/ask">
              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                Start Free Consultation
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="hero-outline" size="lg" className="w-full sm:w-auto">
                View Platform
              </Button>
            </Link>
          </div>
          <div className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[0,1,2].map(i => (
                <div key={i} className="h-9 w-9 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                  {["PS","RK","AP"][i]}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Trusted by <span className="text-foreground font-semibold">5,000+ users</span> across Delhi, Mumbai & Bengaluru
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] bg-primary overflow-hidden">
            <img
              src={courthousePhoto.url}
              alt="Indian High Court building with the national flag"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-primary/45" />
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--accent)/0.4),transparent_60%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Scale className="h-32 w-32 text-accent/30" strokeWidth={1} />
            </div>
            <div className="absolute -bottom-5 -left-5 sm:-bottom-6 sm:-left-6 bg-accent p-6 sm:p-8 text-accent-foreground shadow-xl">
              <p className="font-serif text-3xl sm:text-4xl font-bold leading-none">99.4%</p>
              <p className="mt-2 text-[10px] font-bold tracking-[0.2em] uppercase">Research Accuracy</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Trust strip */}
    <section className="border-y border-border py-8 bg-muted/40">
      <div className="container mx-auto px-4">
        <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground text-center mb-5">
          Aligned with India's leading legal frameworks
        </p>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm font-semibold text-foreground/70">
          <span>IPC / BNS</span>
          <span>CrPC / BNSS</span>
          <span>CPC</span>
          <span>Consumer Protection Act</span>
          <span>Companies Act, 2013</span>
          <span>IT Act, 2000</span>
        </div>
      </div>
    </section>

    {/* Features — dark navy */}
    <section className="bg-primary text-primary-foreground py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 md:flex md:items-end md:justify-between border-b border-primary-foreground/10 pb-10 gap-12">
          <div className="max-w-xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-accent uppercase">Capabilities</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight">
              Advanced capabilities for <span className="italic text-accent">strategic advantage.</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-xs text-sm leading-relaxed text-primary-foreground/60">
            Our AI is informed by decades of Indian judicial history to provide context-aware legal guidance.
          </p>
        </div>
        <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group border border-primary-foreground/10 p-7 transition-colors hover:border-accent"
            >
              <div className="mb-6 h-11 w-11 bg-accent/10 flex items-center justify-center">
                <f.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mb-3 font-serif text-xl">{f.title}</h3>
              <p className="text-sm leading-relaxed text-primary-foreground/55">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="text-[11px] font-bold tracking-[0.25em] text-accent uppercase">Process</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground tracking-tight">
            Three steps to <span className="italic text-accent">legal clarity.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { step: "01", title: "Describe Your Issue", desc: "Type your legal question or describe your situation in your own words." },
            { step: "02", title: "AI Analyzes", desc: "Our AI reviews your query against Indian legal frameworks and precedents." },
            { step: "03", title: "Get Guidance", desc: "Receive structured guidance with applicable laws, actions, and recommendations." },
          ].map((s) => (
            <div key={s.step} className="border-t border-border pt-6">
              <p className="font-serif text-3xl text-accent mb-4">{s.step}</p>
              <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 md:py-28 bg-muted/40 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="text-[11px] font-bold tracking-[0.25em] text-accent uppercase">Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground tracking-tight">
            Trusted across <span className="italic text-accent">India.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-7 bg-card border border-border">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm text-foreground/80 mb-6 leading-relaxed">"{t.text}"</p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground text-sm font-sans">{t.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-primary text-primary-foreground py-20">
      <div className="container mx-auto px-4 text-center max-w-2xl">
        <h2 className="font-serif text-3xl md:text-4xl mb-5 leading-tight">
          Ready for <span className="italic text-accent">legal clarity?</span>
        </h2>
        <p className="text-primary-foreground/60 mb-10 leading-relaxed">
          Ask your legal question now and receive AI-powered guidance grounded in Indian law.
        </p>
        <Link to="/ask">
          <Button variant="hero" size="lg">
            Ask Your Question
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default HomePage;
