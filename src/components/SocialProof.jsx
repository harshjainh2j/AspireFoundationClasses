import { motion } from 'framer-motion';
import { Star, MessageCircle } from 'lucide-react';

const reviews = [
    {
        text: "This coaching is excellent and very comfortable place to study.",
        author: "Student",
    },
    {
        text: "The way teachers explains the solutions are amazing.",
        author: "Student",
    },
    {
        text: "Highly recommend these coaching classes!",
        author: "Student",
    }
];

const SocialProof = () => {
    return (
        <section className="social-proof-section">
            <div className="social-proof-container">
                <motion.div
                    className="rating-badges"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="rating-badge">
                        <div className="stars">
                            {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="var(--accent-color)" color="var(--accent-color)" />)}
                        </div>
                        <span className="rating-score">5.0</span>
                        <span className="rating-text">Google Reviews (53)</span>
                    </div>

                    <div className="rating-badge">
                        <div className="stars">
                            {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="var(--accent-color)" color="var(--accent-color)" />)}
                        </div>
                        <span className="rating-score">4.9/5</span>
                        <span className="rating-text">Justdial (62 votes)</span>
                    </div>
                </motion.div>

                <h2 className="reviews-title">What Our Students Say</h2>

                <div className="reviews-grid">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            className="review-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                        >
                            <MessageCircle size={32} className="review-quote-icon" />
                            <p className="review-text">"{review.text}"</p>
                            <div className="review-author">
                                <div className="author-avatar">
                                    {review.author.charAt(0)}
                                </div>
                                <span>{review.author}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SocialProof;
