import { Link } from 'react-router-dom';

const Events = () => {
    return (
        <div className="home-container animate-fade-in" style={{ paddingTop: '60px' }}>
            <section className="section" style={{ backgroundColor: 'var(--color-bg-dark-alt)' }}>
                <div className="container text-center">
                    <span className="text-small">Exclusive Dining</span>
                    <h1 className="heading-1">Private Events</h1>
                    <p className="text-body mx-auto mt-sm">Host your next VIP gathering, corporate event, or milestone celebration at La Savana.</p>
                </div>
            </section>

            <section className="section">
                <div className="container story-grid">
                    <div className="story-text">
                        <h2 className="heading-2">The Executive Lounge</h2>
                        <p className="text-body mt-sm">
                            Our secluded Premium Lounge offers seating for up to 24 guests against a backdrop of warm ivory linen, embossed gold details, and low candlelight.
                        </p>
                        <p className="text-body mt-sm">
                            We provide highly customized, bespoke multi-course menus that walk your guests through our Four Pillars—Nigeria, Cameroon, Congo, and Jamaica—paired with premium champagnes and wines.
                        </p>

                        <ul className="text-body" style={{ marginTop: '1.5rem', marginBottom: '2rem', listStylePosition: 'inside', lineHeight: '2' }}>
                            <li>Dedicated sommelier and head-waiter service.</li>
                            <li>Bespoke Canapés and Amuse-Bouche selections.</li>
                            <li>State-of-the-art acoustic system for private DJs.</li>
                        </ul>

                        <Link to="/reservations" className="btn-primary">Enquire Now</Link>
                    </div>

                    <div className="story-image-wrap hover-lift" style={{ backgroundColor: 'var(--color-bg-dark)' }}>
                        {/* Using the hero_bg image for the events lounge preview */}
                        <img src="/assets/hero_bg.png" alt="Executive Lounge Setting" className="story-image" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Events;
