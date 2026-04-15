import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Disclaimer = () => (
  <div className="bg-accent/10 border border-accent/20 px-4 py-2 text-center">
    <p className="text-xs text-muted-foreground">
      ⚠️ This platform provides general legal information and not professional legal advice. Please consult a qualified lawyer for serious matters.
    </p>
  </div>
);

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <Disclaimer />
    <main className="flex-1 pt-16">{children}</main>
    <Footer />
  </div>
);

export default Layout;
