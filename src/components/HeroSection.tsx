import heroDog from "@/assets/hero-dog.png";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Paw prints decoration */}
      <div className="absolute top-32 left-12 text-peach-dark text-6xl opacity-40 rotate-[-20deg]">🐾</div>
      <div className="absolute top-60 right-20 text-peach-dark text-5xl opacity-30 rotate-[15deg]">🐾</div>
      <div className="absolute bottom-40 left-1/3 text-peach-dark text-4xl opacity-20 rotate-[30deg]">🐾</div>

      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-8">
        {/* Left content */}
        <div className="flex-1 space-y-6 text-center lg:text-left animate-fade-in-up">
          <span className="inline-block border border-border rounded-full px-4 py-1.5 text-sm font-body font-semibold text-muted-foreground">
            DEMO Pet Shop, Spa & Hotel
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground leading-tight">
            Your Pet's Happiness, Our Priority.
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto lg:mx-0">
            We care for your pets, loving them like family. We are the company where happy pets and happy owners meet.
          </p>
          <a
            href="#contact"
            className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full font-body font-bold text-lg hover:bg-coral-hover transition-colors shadow-lg"
          >
            Make A Reservation
          </a>
        </div>

        {/* Right image */}
        <div className="flex-1 relative flex justify-center">
          <div className="w-80 h-80 md:w-[420px] md:h-[420px] rounded-full bg-peach absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <img
            src={heroDog}
            alt="Happy dog"
            className="relative z-10 w-72 md:w-96 animate-float"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
