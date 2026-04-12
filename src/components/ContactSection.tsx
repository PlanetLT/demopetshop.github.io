import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const facebookPageUrl = "https://www.facebook.com/demopetshop";
  const tiktokPageUrl = "https://www.tiktok.com/@demo_petshop_spa_hotel";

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
            {/* <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                <MapPin className="text-primary" size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">Our Location</h4>
                <p className="text-muted-foreground text-sm">Khat Tar St, Kyaikto, Myanmar</p>
              </div>
            </div> */}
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
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-primary"
                >
                  <path d="M13.5 8.5V6.75c0-.5.36-.75 1.08-.75H16V3h-2.25C11.69 3 10.5 4.2 10.5 6.3v2.2H8v3h2.5V21h3v-9.5H16l.38-3z" />
                </svg>
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">Facebook Page</h4>
                <a
                  href={facebookPageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground text-sm hover:text-primary"
                >
                  facebook.com/demopetshop
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-primary"
                >
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">TikTok Page</h4>
                <a
                  href={tiktokPageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground text-sm hover:text-primary"
                >
                  tiktok.com/@demo_petshop_spa_hotel
                </a>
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
                placeholder="Ma Aye Aye"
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
              src="https://maps.google.com/maps?q=DEMO+Pet+Shop+Spa+Hotel,Khat+Tar+St,Kyaikto,Myanmar&output=embed"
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
