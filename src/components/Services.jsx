const services = [
  {
    title: "General Checkup",
    description: "Routine health checkups and preventive care for all ages.",
    icon: "🩺",
  },
  {
    title: "Dental Care",
    description: "Professional dental treatments and oral health consultations.",
    icon: "🦷",
  },
  {
    title: "Skin Consultation",
    description: "Expert dermatology advice for healthy and glowing skin.",
    icon: "✨",
  },
  {
    title: "Diabetes Care",
    description: "Specialized monitoring and guidance for diabetes management.",
    icon: "💉",
  },
];

import "../styles/Services.css";

const Services = () => {
  return (
    <section className="section" id="services">


      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          Comprehensive healthcare services tailored to your needs.
        </p>
        <div className="card-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
