import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Heritage = () => {
    return (
        <div className="home-container animate-fade-in" style={{ paddingTop: '60px' }}>
            <section className="section" style={{ backgroundColor: 'var(--color-bg-dark-alt)' }}>
                <div className="container text-center">
                    <span className="text-small">Our Origins</span>
                    <h1 className="heading-1">The Culinary Heritage</h1>
                    <p className="text-body mx-auto mt-sm">A tribute to the rich traditions of Nigeria, Ghana, Cameroon, Congo, and Jamaica.</p>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px', padding: '0 2rem' }}>
                    <h2 className="heading-2" style={{ marginBottom: '2rem' }}>Tracing the Fire</h2>
                    <p className="text-body" style={{ marginBottom: '1.5rem' }}>
                        La Savana is more than a dining destination; it is an exploration of cultural intersection. The journey began with a singular vision: to elevate the deeply ingrained culinary traditions of West Africa, Central Africa, and the Caribbean into a highly refined, premium dining experience.
                    </p>
                    <p className="text-body" style={{ marginBottom: '1.5rem' }}>
                        We looked closely at the five great pillars of our heritage. From the smoky depths of <strong>Nigerian</strong> Suya pits and the bustling <strong>Ghanaian</strong> Waakye vendors, to the communal stews of <strong>Cameroon’s</strong> Ndole, the luxurious Moambé sauces of the <strong>Congo</strong> and the vibrant, pimento-wood fire of <strong>Jamaican</strong> jerk.
                    </p>
                    <p className="text-body" style={{ marginBottom: '3rem' }}>
                        These are not just regions; they are narratives. Plates passed down through generations. At La Savana, every ingredient is treated with the utmost respect—whether it’s A5 Wagyu beef seasoned with traditional Yaji, or imported scotch bonnets bringing authentic heat to our seafood.
                    </p>

                    <h3 className="heading-3 mb-md">Our Promise</h3>
                    <ul className="text-body" style={{ marginBottom: '2rem', listStylePosition: 'inside', lineHeight: '2' }}>
                        <li><strong>Authenticity</strong>: We do not compromise on traditional flavor bases.</li>
                        <li><strong>Refinement</strong>: Every dish is plated like modern art.</li>
                        <li><strong>Sourcing</strong>: We bridge local UK artisan produce with native African and Caribbean spices.</li>
                    </ul>

                    <div style={{ marginTop: '3rem' }}>
                        <Link to="/menu" className="btn-secondary">Explore the Menu <ArrowRight size={18} /></Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Heritage;
