import { Link } from 'react-router-dom';
import { Menu as MenuIcon, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    LA SAVANA
                </Link>
                <div className="navbar-links desktop">
                    <Link to="/menu" className="nav-link">Menu</Link>
                    <Link to="/heritage" className="nav-link">Heritage</Link>
                    <Link to="/events" className="nav-link">Events</Link>
                    <Link to="/reservations" className="nav-btn-primary">Book a Table</Link>
                </div>
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
                </button>
            </div>

            {isOpen && (
                <div className="mobile-menu animate-fade-in">
                    <Link to="/menu" className="mobile-link" onClick={() => setIsOpen(false)}>Menu</Link>
                    <Link to="/heritage" className="mobile-link" onClick={() => setIsOpen(false)}>Heritage</Link>
                    <Link to="/events" className="mobile-link" onClick={() => setIsOpen(false)}>Events</Link>
                    <Link to="/reservations" className="mobile-link btn" onClick={() => setIsOpen(false)}>Book a Table</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
