import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer section">
            <div className="container footer-content">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">LA SAVANA</Link>
                    <p className="footer-tagline">African & West Indies Fusion</p>
                    <p className="footer-desc">A ceremonial fusion dining experience in the heart of Coventry.</p>
                </div>

                <div className="footer-links">
                    <div className="footer-col">
                        <h4 className="footer-heading">Quick Links</h4>
                        <div className="footer-item"><Link to="/menu">Our Menu</Link></div>
                        <div className="footer-item"><Link to="/heritage">Heritage & Story</Link></div>
                        <div className="footer-item"><Link to="/events">Private Events</Link></div>
                        <div className="footer-item"><Link to="/reservations">Reservations</Link></div>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Visit</h4>
                        <div className="footer-item">
                            <MapPin size={16} />
                            <p>49 Corporation St<br />Coventry CV1 1GX<br />United Kingdom</p>
                        </div>
                        <div className="footer-item">
                            <Phone size={16} />
                            <a href="tel:07943418243">07943 418243</a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Hours</h4>
                        <div className="footer-item">
                            <Clock size={16} />
                            <p>Tue - Thu: 5pm - 10pm<br />Fri - Sat: 5pm - 11pm<br />Sun: 1pm - 9pm<br />Mon: Closed</p>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Follow Us</h4>
                        <div className="social-links">
                            <a href="#" className="social-link">Instagram</a>
                            <a href="#" className="social-link">Facebook</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} La Savana. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
