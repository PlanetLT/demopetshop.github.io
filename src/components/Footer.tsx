import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground py-10">
      <div className="container mx-auto px-4 text-center">
        <h3 className="font-display text-2xl font-bold text-background mb-2">
          🐾 Pet Spa & Store
        </h3>
        <p className="text-background/60 text-sm mb-6">Where Happy Pets Get Groomed & Styled!</p>
        <div className="flex justify-center gap-6 mb-6">
          <a href="#home" className="text-background/60 hover:text-primary text-sm">Home</a>
          <a href="#services" className="text-background/60 hover:text-primary text-sm">Services</a>
          <a href="#pricing" className="text-background/60 hover:text-primary text-sm">Pricing</a>
          <a href="#contact" className="text-background/60 hover:text-primary text-sm">Contact</a>
        </div>
        <div className="border-t border-background/10 pt-6">
          <p className="text-background/40 text-xs flex items-center justify-center gap-1">
            Made with <Heart size={12} className="text-primary" /> Pet Spa and Store © 2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
