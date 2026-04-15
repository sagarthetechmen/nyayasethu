import { Scale } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Scale className="h-6 w-6 text-accent" />
            <span className="text-xl font-serif font-bold">NyayaGuide</span>
          </div>
          <p className="text-sm opacity-80 max-w-md leading-relaxed">
            AI-powered legal guidance for Indian citizens and businesses. Making legal knowledge accessible to everyone.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-accent font-sans text-sm uppercase tracking-wider">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {["Home", "Ask Question", "About", "Contact"].map((l) => (
              <Link
                key={l}
                to={l === "Home" ? "/" : l === "Ask Question" ? "/ask" : `/${l.toLowerCase()}`}
                className="text-sm opacity-70 hover:opacity-100 transition-opacity"
              >
                {l}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-accent font-sans text-sm uppercase tracking-wider">Legal</h4>
          <div className="flex flex-col gap-2">
            {["Privacy Policy", "Terms of Service", "Disclaimer"].map((l) => (
              <span key={l} className="text-sm opacity-70 cursor-pointer hover:opacity-100 transition-opacity">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-10 pt-6">
        <p className="text-xs opacity-60 text-center leading-relaxed max-w-3xl mx-auto">
          ⚠️ <strong>Disclaimer:</strong> This platform provides general legal information and not professional legal advice. Please consult a qualified lawyer for serious matters. NyayaGuide is not a law firm and does not provide attorney-client relationships.
        </p>
        <p className="text-xs opacity-40 text-center mt-3">
          © {new Date().getFullYear()} NyayaGuide. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
