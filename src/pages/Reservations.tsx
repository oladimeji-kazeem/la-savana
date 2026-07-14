import { Calendar, Users, Clock } from 'lucide-react';
import './Reservations.css';

const Reservations = () => {
    return (
        <div className="reservations-page animate-fade-in">
            <div className="container sections-wrap">

                <div className="reservations-info">
                    <span className="text-small">Reservations</span>
                    <h1 className="heading-1">Book a Table</h1>
                    <p className="text-body mt-sm">
                        Join the grand opening guestlist or secure a future table at La Savana. Experience ceremonial fusion dining with us.
                    </p>

                    <div className="info-cards mt-lg">
                        <div className="info-card">
                            <Clock size={24} className="icon-primary" />
                            <h4 className="heading-4">Opening Times</h4>
                            <p>Tue - Thu: 5pm - 10pm</p>
                            <p>Fri - Sat: 5pm - 11pm</p>
                        </div>
                        <div className="info-card">
                            <Users size={24} className="icon-primary" />
                            <h4 className="heading-4">Large Groups</h4>
                            <p>For parties larger than 8, please contact us directly via phone or email for special arrangements.</p>
                        </div>
                    </div>
                </div>

                <div className="reservations-form-wrap">
                    <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
                        <h3 className="heading-3 mb-md">Reservation Details</h3>

                        <div className="form-group row-2">
                            <div className="input-wrap">
                                <label>Date</label>
                                <div className="input-with-icon">
                                    <Calendar size={18} />
                                    <input type="date" required className="form-input" />
                                </div>
                            </div>
                            <div className="input-wrap">
                                <label>Time</label>
                                <div className="input-with-icon">
                                    <Clock size={18} />
                                    <input type="time" required className="form-input" />
                                </div>
                            </div>
                        </div>

                        <div className="form-group row-2 mt-md">
                            <div className="input-wrap">
                                <label>Number of Guests</label>
                                <div className="input-with-icon">
                                    <Users size={18} />
                                    <select className="form-input" required>
                                        <option value="1">1 Person</option>
                                        <option value="2" selected>2 People</option>
                                        <option value="3">3 People</option>
                                        <option value="4">4 People</option>
                                        <option value="5">5 People</option>
                                        <option value="6">6 People</option>
                                        <option value="7">7 People</option>
                                        <option value="8">8 People</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <h3 className="heading-3 mb-md mt-lg">Contact Information</h3>

                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="John Doe" required className="form-input" />
                        </div>

                        <div className="form-group row-2 mt-md">
                            <div className="input-wrap">
                                <label>Email Address</label>
                                <input type="email" placeholder="john@example.com" required className="form-input" />
                            </div>
                            <div className="input-wrap">
                                <label>Phone Number</label>
                                <input type="tel" placeholder="+44 7943 418243" required className="form-input" />
                            </div>
                        </div>

                        <div className="form-group mt-md">
                            <label>Special Requests (Optional)</label>
                            <textarea rows={4} placeholder="Dietary requirements, special occasions..." className="form-input"></textarea>
                        </div>

                        <button type="submit" className="btn-primary w-full mt-lg">Request Booking</button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Reservations;
