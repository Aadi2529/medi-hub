import Navbar from "../../components/Navbar";
import HeroSection from "../../components/HeroSection";
import Services from "../../components/Services";
import Footer from "../../components/Footer";
import "../../styles/LandingPage.css";

const features = [

  {
    title: "Experienced Doctors",
    description: "Consult with qualified specialists across multiple departments.",
    icon: "👨‍⚕️",
  },
  {
    title: "Easy Appointment Booking",
    description: "Book, view, and manage appointments in just a few clicks.",
    icon: "📅",
  },
  {
    title: "Secure Records",
    description: "Your health information is stored safely on your device.",
    icon: "🔒",
  },
  {
    title: "Fast Service",
    description: "Quick confirmations and smooth clinic management workflow.",
    icon: "⚡",
  },
];

const LandingPage = () => {
  return (
    <>
      <Navbar variant="landing" />
      <HeroSection />
      <Services />

      <section className="section section-alt" id="about">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">
            We combine modern technology with compassionate care.
          </p>
          <div className="card-grid">
            {features.map((feature) => (
              <div className="feature-card" key={feature.title}>
                <span className="feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default LandingPage;
