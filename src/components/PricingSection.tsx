import { Check, Star } from "lucide-react";

const individualPricing = [
  {
    title: "3-Months-Old Breeds",
    items: [
      { emoji: "🛁", label: "Normal Bathing", price: "399 Ks" },
      { emoji: "🫧", label: "Foam Bathing", price: "499 Ks" },
      { emoji: "✂️", label: "Nail Cutting", price: "100 Ks" },
      { emoji: "👂", label: "Ear Cleaning", price: "100 Ks" },
      { emoji: "🐶", label: "Basic Face Cut", price: "100 Ks" },
      { emoji: "🐾", label: "Under Paws", price: "100 Ks" },
    ],
    package: { label: "Complete Grooming Package", price: "699 Ks" },
    savings: "Save 599 Ks",
  },
  {
    title: "Small & Medium Breeds",
    featured: true,
    items: [
      { emoji: "🛁", label: "Bathing & Blow Dry", price: "599 Ks" },
      { emoji: "✂️", label: "Grooming/Hair Cut", price: "799 Ks" },
      { emoji: "🧴", label: "Medicated Bathing", price: "699 Ks" },
      { emoji: "✂️", label: "Nail Cutting, Grinding & Hygiene Trim", price: "150 Ks" },
      { emoji: "👂", label: "Ear Cleaning", price: "100" },
      { emoji: "🐾", label: "Under Paws", price: "150 Ks" },
      { emoji: "🪥", label: "Teeth Brushing", price: "150 Ks" },
    ],
    package: { label: "Complete Grooming Package", price: "1,499 Ks" },
    savings: "Save 1,148 Ks",
  },
  {
    title: "Large Breeds",
    items: [
      { emoji: "🛁", label: "Bathing & Blow Dry", price: "699 Ks" },
      { emoji: "✂️", label: "Grooming/Hair Cut", price: "999 Ks" },
      { emoji: "🧴", label: "Medicated Bathing", price: "799 Ks" },
      { emoji: "✂️", label: "Nail Cutting, Grinding & Hygiene Trim", price: "150 Ks" },
      { emoji: "👂", label: "Ear Cleaning", price: "100 Ks" },
      { emoji: "🐾", label: "Under Paws", price: "150 Ks" },
      { emoji: "🪥", label: "Teeth Brushing", price: "150 Ks" },
    ],
    package: { label: "Complete Grooming Package", price: "1,699 Ks" },
    savings: "Save 1,348 Ks",
  },
];

const specialPackages = [
  {
    title: "Annual Pack",
    price: "9,999",
    features: [
      "12 Baths With Ear Cleaning, Nail Cutting, Grinding & Hygiene Trim",
      "4 Complete Groomings followed by Bath, Ear Cleaning, Nail Cutting & Grinding",
    ],
    featured: true,
  },
  {
    title: "6 Months Pack",
    price: "4,999",
    features: [
      "5 Baths With Ear Cleaning, Nail Cutting, Grinding & Hygiene Trim",
      "2 Complete Groomings followed by Bath, Ear Cleaning, Nail Cutting & Grinding",
    ],
  },
  {
    title: "3 Months Pack",
    price: "2,499",
    features: [
      "2 Baths With Ear Cleaning, Nail Cutting, Grinding & Hygiene Trim",
      "1 Complete Grooming followed by Bath, Ear Cleaning, Nail Cutting & Grinding",
    ],
  },
];

const boardingPricing = [
  {
    title: "Small & Medium Breeds",
    items: [
      { emoji: "🏠", label: "Full Day Boarding (Including Food)", price: "699 Ks" },
      { emoji: "🕐", label: "Half Day Boarding (Including Food)", price: "499 Ks" },
    ],
    bonuses: [
      "Boarding 5+ days – 50% off Bathing & Nail Cutting",
      "Boarding 7+ days – 100% off Bathing & Nail Cutting",
    ],
  },
  {
    title: "Large Breeds",
    items: [
      { emoji: "🏠", label: "Full Day Boarding (Including Food)", price: "799 Ks" },
      { emoji: "🕐", label: "Half Day Boarding (Including Food)", price: "599 Ks" },
    ],
    bonuses: [
      "Boarding 5+ days – 50% off Bathing & Nail Cutting",
      "Boarding 7+ days – 100% off Bathing & Nail Cutting",
    ],
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-primary font-body font-semibold text-sm uppercase tracking-wider">Pricing</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">Our Prices</h2>
        </div>

        {/* Individual Services */}
        <h3 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
          1) Individual Services Pricing
        </h3>
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {individualPricing.map((plan) => (
            <div
              key={plan.title}
              className={`rounded-2xl p-6 border-2 transition-shadow ${
                plan.featured
                  ? "border-primary bg-card shadow-xl scale-[1.02]"
                  : "border-border bg-card shadow-md hover:shadow-lg"
              }`}
            >
              <h4 className="font-display text-xl font-bold text-foreground mb-4">{plan.title}</h4>
              <ul className="space-y-3 mb-6">
                {plan.items.map((item, i) => (
                  <li key={i} className="flex justify-between items-center text-sm">
                    <span className="text-foreground">
                      {item.emoji} {item.label}
                    </span>
                    <span className="font-bold text-foreground">{item.price}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-accent rounded-xl p-4 mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <Star size={16} className="text-primary" />
                  <span className="font-bold text-foreground">{plan.package.label}</span>
                </div>
                <span className="font-display text-2xl font-bold text-primary">{plan.package.price}</span>
              </div>
              <p className="text-center text-sm text-primary font-semibold">🎉 {plan.savings} with the package!</p>
              <a
                href="#contact"
                className="mt-4 block text-center bg-primary text-primary-foreground py-3 rounded-full font-bold hover:bg-coral-hover transition-colors"
              >
                Choose Plan
              </a>
            </div>
          ))}
        </div>

        {/* Special Grooming Packages */}
        <h3 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
          2) Special Grooming Packages
        </h3>
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {specialPackages.map((pkg) => (
            <div
              key={pkg.title}
              className={`rounded-2xl p-6 border-2 transition-shadow ${
                pkg.featured
                  ? "border-primary bg-card shadow-xl"
                  : "border-border bg-card shadow-md hover:shadow-lg"
              }`}
            >
              <h4 className="font-display text-xl font-bold text-foreground mb-2">{pkg.title}</h4>
              <div className="mb-4">
                <span className="text-sm text-muted-foreground">Ks</span>
                <span className="font-display text-4xl font-bold text-primary">{pkg.price}</span>
              </div>
              <ul className="space-y-3 mb-6">
                {pkg.features.map((feat, i) => (
                  <li key={i} className="flex gap-2 text-sm text-foreground">
                    <Check size={16} className="text-primary shrink-0 mt-0.5" />
                    {feat}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="block text-center bg-primary text-primary-foreground py-3 rounded-full font-bold hover:bg-coral-hover transition-colors"
              >
                Choose Plan
              </a>
            </div>
          ))}
        </div>

        {/* Pet Boarding */}
        <h3 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
          3) Pet Boarding Pricing
        </h3>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {boardingPricing.map((plan) => (
            <div key={plan.title} className="rounded-2xl p-6 border-2 border-border bg-card shadow-md">
              <h4 className="font-display text-xl font-bold text-foreground mb-4">{plan.title}</h4>
              <ul className="space-y-3 mb-4">
                {plan.items.map((item, i) => (
                  <li key={i} className="flex justify-between items-center text-sm">
                    <span className="text-foreground">
                      {item.emoji} {item.label}
                    </span>
                    <span className="font-bold text-foreground">{item.price}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-accent rounded-xl p-3 space-y-1">
                {plan.bonuses.map((b, i) => (
                  <p key={i} className="text-sm font-semibold text-primary">
                    {i === 0 ? "🎁" : "🎉"} {b}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
