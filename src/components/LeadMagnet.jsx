import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Phone, Clock } from 'lucide-react';

const LeadMagnet = () => {
    return (
        <section className="lead-magnet-section">
            <div className="lead-magnet-container glass-panel">
                <div className="lead-content">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Ready to Accelerate Your Learning?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Join Aspire Foundation Classes today and secure your future with the best educators in Sagar.
                    </motion.p>

                    <motion.div
                        className="info-list"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="info-item">
                            <MapPin size={24} className="info-icon" />
                            <p>Battalion Rd, Near Gyan Ganga School, Vidya Puram, Makroniya, Sagar, MP – 470004</p>
                        </div>
                        <div className="info-item">
                            <Phone size={24} className="info-icon" />
                            <p>083191 89884</p>
                        </div>
                        <div className="info-item">
                            <Clock size={24} className="info-icon" />
                            <p>Open Today: Closes at 8 PM</p>
                        </div>
                    </motion.div>

                    <motion.a
                        href={`https://wa.me/8319189884?text=${encodeURIComponent("hey Aspire Classes I want to join the classes ")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="cta-button primary large"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        Enroll Now via WhatsApp <ArrowRight size={20} />
                    </motion.a>
                </div>

                <motion.div
                    className="lead-image-wrapper"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <img src="/assets/05.webp" alt="Aspire Classes Students" className="lead-image" />
                </motion.div>
            </div>
        </section>
    );
};

export default LeadMagnet;
