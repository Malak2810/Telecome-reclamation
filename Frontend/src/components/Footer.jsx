import React from "react";
import logo from "../assets/image.png"; // replace with your logo path
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left: Logo and description */}
        <div className="footer-left">
          <img src={logo} alt="Tunisie Telecom" className="footer-logo" />
          <div>
            <h3 className="footer-title">Portail Réclamations</h3>
            <p className="footer-subtitle">Tunisie Telecom</p>
          </div>
        </div>

        {/* Middle: Quick links */}
        <div className="footer-middle">
          <h4>Liens utiles</h4>
          <ul>
            <li><a href="#home">Accueil</a></li>
            <li><a href="#reclamations">Réclamations</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#help">Aide</a></li>
          </ul>
        </div>

        {/* Right: Social & copyright */}
        <div className="footer-right">
          <h4>Suivez-nous</h4>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaInstagram /></a>
          </div>
          <p>© {new Date().getFullYear()} Tunisie Telecom. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
