import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-overlay"></div>
                <div className="container hero-content animate-fade-in delay-100">
                    <h1 className="heading-1">La Savana</h1>
                    <p className="hero-subtitle delay-200">
                        Where the fire of the Savannah meets the soul of the Caribbean — plated with modern culinary refinement in the heart of Coventry.
                    </p>
                    <div className="hero-actions delay-300">
                        <Link to="/reservations" className="btn-primary">Book a Table</Link>
                        <Link to="/menu" className="btn-secondary">View Menu <ArrowRight size={18} /></Link>
                    </div>
                </div>
            </section>

            {/* The Fusion Story */}
            <section id="story" className="section story-section">
                <div className="container story-grid">
                    <div className="story-text">
                        <span className="text-small">The Fusion Story</span>
                        <h2 className="heading-2">Three continents,<br />one plate.</h2>
                        <p className="text-body">
                            La Savana was born from a heritage that stretches from the smoky kitchens of Douala to the sun-bright shores of Kingston. Ntaba, Ndole, jerk and plantain — dishes cooked with generational secrets, plated with modern precision.
                        </p>
                        <p className="text-body">
                            Every service is a keepsake. Every bite is a passage — an invitation to sit at the same table our ancestors set.
                        </p>

                        <div className="story-features">
                            <div className="feature">
                                <h3 className="heading-4">Authentic Flavors</h3>
                                <p>Scotch bonnet, palm oil, bitterleaf and pimento — sourced from traditional producers and cooked over open flame.</p>
                            </div>
                            <div className="feature">
                                <h3 className="heading-4">Premium Lounge</h3>
                                <p>An intimate room of embossed gold, warm ivory linen and low candlelight — a place for slow, ceremonial dining.</p>
                            </div>
                        </div>
                    </div>
                    <div className="story-image-wrap hover-lift">
                        <img src="/assets/fusion_story.png" alt="Fusion Story Dish" className="story-image" />
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section id="experience" className="section gallery-section">
                <div className="container">
                    <div className="gallery-header">
                        <span className="text-small">The Gallery</span>
                        <h2 className="heading-2">Plated like art.</h2>
                    </div>
                    <div className="gallery-marquee-container">
                        <div className="gallery-grid">
                            {[
                                { src: "/assets/dish_egusi.png", alt: "Premium Egusi Soup & Pounded Yam", title: "Premium Egusi Soup & Pounded Yam", location: "Coventry, UK" },
                                { src: "/assets/dish_grilled_fish_jollof.png", alt: "Grilled Fish & Jollof Rice", title: "Grilled Fish & Jollof Rice", location: "Coventry, UK" },
                                { src: "/assets/dish_ntaba.jpg", alt: "Signature Grilled Ntaba", title: "Signature Grilled Ntaba", location: "Coventry, UK" },
                                { src: "/assets/dish_grilled_fish.png", alt: "Cameroonian Grilled Fish (Poisson Braisé)", title: "Cameroonian Grilled Fish", location: "Coventry, UK" },
                                { src: "/assets/dish_poulet_dg.png", alt: "Poulet DG", title: "Poulet DG", location: "Coventry, UK" },
                                { src: "/assets/dish_cameroonian_braise.png", alt: "Cameroonian Braise", title: "Cameroonian Braise", location: "Coventry, UK" },
                                { src: "/assets/dish_ndole.jpg", alt: "Cameroonian Ndolè & Miondo", title: "Cameroonian Ndolè & Miondo", location: "Coventry, UK" }
                            ].map((item, index) => (
                                <div className="gallery-item hover-lift" key={index}>
                                    <img src={item.src} alt={item.alt} />
                                    <div className="gallery-caption">
                                        <h4>{item.title}</h4>
                                        <p>{item.location}</p>
                                    </div>
                                </div>
                            ))}
                            {[
                                { src: "/assets/dish_egusi.png", alt: "Premium Egusi Soup & Pounded Yam", title: "Premium Egusi Soup & Pounded Yam", location: "Coventry, UK" },
                                { src: "/assets/dish_grilled_fish_jollof.png", alt: "Grilled Fish & Jollof Rice", title: "Grilled Fish & Jollof Rice", location: "Coventry, UK" },
                                { src: "/assets/dish_ntaba.jpg", alt: "Signature Grilled Ntaba", title: "Signature Grilled Ntaba", location: "Coventry, UK" },
                                { src: "/assets/dish_grilled_fish.png", alt: "Cameroonian Grilled Fish (Poisson Braisé)", title: "Cameroonian Grilled Fish", location: "Coventry, UK" },
                                { src: "/assets/dish_poulet_dg.png", alt: "Poulet DG", title: "Poulet DG", location: "Coventry, UK" },
                                { src: "/assets/dish_cameroonian_braise.png", alt: "Cameroonian Braise", title: "Cameroonian Braise", location: "Coventry, UK" },
                                { src: "/assets/dish_ndole.jpg", alt: "Cameroonian Ndolè & Miondo", title: "Cameroonian Ndolè & Miondo", location: "Coventry, UK" }
                            ].map((item, index) => (
                                <div className="gallery-item hover-lift" key={`dup-${index}`} aria-hidden="true">
                                    <img src={item.src} alt={item.alt} />
                                    <div className="gallery-caption">
                                        <h4>{item.title}</h4>
                                        <p>{item.location}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Digital Menu Preview */}
            <section className="section menu-preview-section">
                <div className="container text-center">
                    <span className="text-small">The Five Pillars of Savana</span>
                    <h2 className="heading-2">A Journey Across Regions</h2>

                    <div className="preview-items" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
                        <div className="preview-item" style={{ flex: '1 1 calc(33% - 2rem)', minWidth: '250px' }}>
                            <h4 className="heading-4">Nigerian Excellence</h4>
                            <p className="text-body mx-auto">From A5 Wagyu Suya to Fine Jollof Arancini — experience the vibrant, fiery spirit of Nigeria plated with modern refinement.</p>
                        </div>
                        <div className="preview-item" style={{ flex: '1 1 calc(33% - 2rem)', minWidth: '250px' }}>
                            <h4 className="heading-4">Ghanaian Mastery</h4>
                            <p className="text-body mx-auto">Opulent Waakye platters and delicate Red Red with Sea Scallops showcasing the soul of Accra.</p>
                        </div>
                        <div className="preview-item" style={{ flex: '1 1 calc(33% - 2rem)', minWidth: '250px' }}>
                            <h4 className="heading-4">Cameroonian Heritage</h4>
                            <p className="text-body mx-auto">Slow-braised Ndole with Black Tiger Prawns and Signature Ntaba Cutlets cooked over open flame.</p>
                        </div>
                        <div className="preview-item" style={{ flex: '1 1 calc(33% - 2rem)', minWidth: '250px' }}>
                            <h4 className="heading-4">Congolese Opulence</h4>
                            <p className="text-body mx-auto">Luxurious Filet de Bœuf à la Moambé and delicate Liboke de Poisson wrapped in banana leaves.</p>
                        </div>
                        <div className="preview-item" style={{ flex: '1 1 calc(33% - 2rem)', minWidth: '250px' }}>
                            <h4 className="heading-4">Jamaican Fire</h4>
                            <p className="text-body mx-auto">Oak-smoked Jerk Pork Belly and Ackee & Saltfish Timbales, honoring the bold heritage of the Caribbean.</p>
                        </div>
                    </div>

                    <Link to="/menu" className="btn-secondary mt-lg">View Full Menu <ArrowRight size={18} /></Link>
                </div>
            </section>

            {/* Reservations CTA */}
            <section className="section cta-section">
                <div className="cta-overlay"></div>
                <div className="container cta-content text-center">
                    <span className="text-small">Reservations</span>
                    <h2 className="heading-2">Reserve your seat at the first feast.</h2>
                    <p className="text-body mx-auto mb-lg text-white">
                        Our Grand Opening guestlist is filling. Secure your table for 26 July 2026 — or any evening thereafter.
                    </p>
                    <Link to="/reservations" className="btn-primary">Book a Table</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
