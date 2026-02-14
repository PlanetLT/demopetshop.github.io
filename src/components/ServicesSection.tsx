import serviceGrooming from "@/assets/service-grooming.jpg";
import serviceFood from "@/assets/service-food.jpg";
import serviceDaycare from "@/assets/service-daycare.jpg";
import servicePharmacy from "@/assets/service-pharmacy.jpg";

const services = [
  {
    title: "Pet Grooming",
    description: "Top-quality grooming services using gentle techniques and premium products for a stress-free experience.",
    image: serviceGrooming,
  },
  {
    title: "Pet Food & Accessories",
    description: "Wide range of high-quality pet food and accessories to keep your furry friends happy and healthy.",
    image: serviceFood,
  },
  {
    title: "Pet Day Care",
    description: "A loving and secure environment where your pets feel right at home while you're away.",
    image: serviceDaycare,
  },
  {
    title: "Animal Pharmacy",
    description: "Fully stocked pharmacy with prescription medications and supplements for your pet's health needs.",
    image: servicePharmacy,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-primary font-body font-semibold text-sm uppercase tracking-wider">We are best in</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">Our Services</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
