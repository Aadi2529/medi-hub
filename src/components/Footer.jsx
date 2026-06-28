import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer" id="contact">



      <div className="container footer-grid">
        <div>
          <h3>MediCare Hub</h3>
          <p>Your trusted partner for smart clinic management and patient care.</p>
        </div>

        <div>
          <h4>Contact Details</h4>
          <p>Email: support@medicarehub.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: 42 Health Street, Pune, Maharashtra 411001</p>
        </div>

        <div>
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <p className="footer-copy">
        &copy; {new Date().getFullYear()} MediCare Hub. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
