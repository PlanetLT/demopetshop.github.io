import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Pet Grooming");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Inquiry: ${service}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nService: ${service}\n\n${message}`);
    window.location.href = `mailto:info@demopetshop.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-primary font-body font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">Contact Us</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                <MapPin className="text-primary" size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">Our Location</h4>
                <p className="text-muted-foreground text-sm">Khat Tar St, Kyaikto, Myanmar</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                <Phone className="text-primary" size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">Phone</h4>
                <a href="tel:+959402180580" className="text-muted-foreground text-sm hover:text-primary">+95 9 40218 0580</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                <Mail className="text-primary" size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">Email</h4>
                <p className="text-muted-foreground text-sm">info@demopetshop.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                <Clock className="text-primary" size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">Working Hours</h4>
                <p className="text-muted-foreground text-sm">Mon - Sun: 9:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>

          <form className="bg-card rounded-2xl p-6 shadow-md space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="John Doe"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="+95 XXXXX XXXXX"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">Service Required</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option>Pet Grooming</option>
                <option>Pet Boarding</option>
                <option>Pet Day Care</option>
                <option>Home Services</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">Message</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                placeholder="Tell us about your pet..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-full font-bold hover:bg-coral-hover transition-colors"
            >
              Send Message
            </button>
          </form>
      </div>

        {/* Map */}
        <div className="max-w-5xl mx-auto mt-12">
          <div className="rounded-2xl overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.!2d97.0095!3d17.3075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30c0e1a1a1a1a1a1%3A0x0!2sDEMO+Pet+Shop!5e0!3m2!1sen!2smm!4v1"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="DEMO Pet Shop, Spa & Hotel Location"
              className="w-full"
            />
          </div>
        </div>
    </div>
  </section>
  );
};

export default ContactSection;
