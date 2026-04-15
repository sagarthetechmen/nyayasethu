import Layout from "@/components/Layout";
import { Shield, Target, Users, BookOpen } from "lucide-react";

const AboutPage = () => (
  <Layout>
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About <span className="text-gold-gradient">NyayaGuide</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Making legal knowledge accessible to every Indian citizen through the power of artificial intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {[
            { icon: Target, title: "Our Mission", desc: "To democratize legal knowledge in India by providing free, AI-powered legal guidance that helps citizens understand their rights and navigate the legal system." },
            { icon: Shield, title: "Trust & Privacy", desc: "Your queries are treated with utmost confidentiality. We do not store personal data or share your information with third parties." },
            { icon: Users, title: "Who We Serve", desc: "Individual citizens, small business owners, students, and anyone who needs to understand Indian laws without the barrier of expensive legal consultations." },
            { icon: BookOpen, title: "Our Approach", desc: "We combine AI technology with comprehensive knowledge of Indian legal frameworks to deliver structured, easy-to-understand legal guidance." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-xl bg-card border border-border">
              <item.icon className="h-8 w-8 text-accent mb-3" />
              <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default AboutPage;
