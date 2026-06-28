import { Link } from "react-router-dom";
import "../styles/HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text-container">
          <span className="hero-badge">Trusted Healthcare Platform</span>
          <h1>MediCare Hub</h1>
          <p className="hero-subtitle">
            Smart Clinic Management for Better Patient Care
          </p>
          <p className="hero-text">
            Book appointments with experienced doctors, manage your health records,
            and get quality care — all in one place.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary btn-lg">
              Book Appointment
            </Link>
            <Link to="/login" className="btn btn-outline btn-lg">
              Login
            </Link>
          </div>
        </div>
        
        <div className="hero-image-container">
          <img src="/medicare_hero_banner.png" alt="Medicare Hub Banner" className="hero-image" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
