import { Link } from 'react-router-dom';
import { menuItems } from '../data/menu';
import './Menu.css';

const Menu = () => {
    const countries = ['Nigeria', 'Ghana', 'Cameroon', 'Congo', 'Jamaica'] as const;

    return (
        <div className="menu-page animate-fade-in">
            <div className="menu-header">
                <div className="container text-center">
                    <span className="text-small">Culinary Journey</span>
                    <h1 className="heading-1">The 50-Plate Fusion Collection</h1>
                    <p className="text-body mx-auto mt-sm">A highly comprehensive dining experience spanning deeply across the high-end culinary heritage of Nigeria, Ghana, Cameroon, Congo, and Jamaica.</p>
                </div>
            </div>

            <div className="container menu-content section">
                {countries.map(country => (
                    <div key={country} className="menu-category">
                        <h2 className="heading-3 category-title">{country} Excellence</h2>
                        <div className="menu-items grid-2">
                            {menuItems.filter(item => item.country === country).map(item => (
                                <Link to={`/menu/${item.id}`} key={item.id} className="menu-item-card hover-lift">
                                    <div className="item-card-image" style={{ backgroundImage: `url(${item.image})` }}></div>
                                    <div className="item-card-text">
                                        <h4 className="heading-4">{item.name}</h4>
                                        <p className="item-desc">{item.description}</p>
                                        <div className="item-price">£{item.price}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Menu;
