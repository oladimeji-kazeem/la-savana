import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { menuItems } from '../data/menu';
import './MenuItemDetails.css';

const MenuItemDetails = () => {
    const { id } = useParams<{ id: string }>();
    const item = menuItems.find(i => i.id === id);

    if (!item) {
        return (
            <div className="home-container" style={{ paddingTop: '150px', textAlign: 'center' }}>
                <h2 className="heading-2">Item not found</h2>
                <Link to="/menu" className="btn-secondary mt-lg">Return to Menu</Link>
            </div>
        );
    }

    return (
        <div className="item-details-page animate-fade-in">
            <div className="details-hero" style={{ backgroundImage: `url(${item.image})` }}>
                <div className="hero-overlay"></div>
                <div className="container details-hero-content">
                    <Link to="/menu" className="back-link hover-lift">
                        <ArrowLeft size={20} /> Back to Menu
                    </Link>
                    <span className="text-small details-country mt-lg">{item.country}</span>
                    <h1 className="heading-1 details-title">{item.name}</h1>
                </div>
            </div>

            <div className="container item-content-wrap section">
                <div className="item-main-text">
                    <h3 className="heading-3 mb-md">The Heritage</h3>
                    <p className="text-body" style={{ fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '100%' }}>
                        {item.longDescription}
                    </p>

                    <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--color-border)' }}>
                        <h4 className="heading-4" style={{ color: 'var(--color-primary)' }}>£{item.price}</h4>
                    </div>

                    <div className="mt-lg">
                        <Link to="/reservations" className="btn-primary">Reserve a Table to Taste</Link>
                    </div>
                </div>

                <div className="item-side-card">
                    <img src={item.image} alt={item.name} className="side-card-img" />
                    <div className="side-card-info">
                        <h4 className="heading-4 mb-xs">Culture Profile</h4>
                        <p className="text-body mb-sm">This dish represents the culinary excellence of <strong>{item.country}</strong>.</p>
                        <p className="text-small">Curated for The Five Pillars of Savana.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MenuItemDetails;
