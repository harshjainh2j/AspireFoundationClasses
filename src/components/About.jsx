import { motion } from 'framer-motion';
import { BookOpen, Users, Award, Target } from 'lucide-react';

const About = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section className="about-section" id="about">
            <div className="about-container">
                <motion.div
                    className="about-header"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                >
                    <motion.h2 variants={itemVariants}>About Aspire Foundation</motion.h2>
                    <motion.p variants={itemVariants} className="about-subtitle">
                        One of the fastest-growing institutes in Sagar, dedicated to providing the best quality education.
                    </motion.p>
                </motion.div>

                <div className="about-content">
                    <motion.div
                        className="about-text-card glass-panel"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3>Our Journey</h3>
                        <p>
                            Started in July 2021 with only 2 students by Mr. Sonu Jain (MTech, NIT Karnataka),
                            Aspire Foundation Classes has rapidly emerged as one of the most trusted educational
                            institutions in the region.
                        </p>
                        <p>
                            Our mission is simple: to provide the best quality education at the most affordable price,
                            ensuring every student has the opportunity to achieve their dreams.
                        </p>
                        <div className="stats-grid">
                            <div className="stat-item">
                                <Target size={32} className="stat-icon" />
                                <span className="stat-number">2021</span>
                                <span className="stat-label">Established</span>
                            </div>
                            <div className="stat-item">
                                <Award size={32} className="stat-icon" />
                                <span className="stat-number">#1</span>
                                <span className="stat-label">Choice in Sagar</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="courses-grid"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={containerVariants}
                    >
                        <motion.div className="course-card" variants={itemVariants}>
                            <div className="course-icon-wrapper">
                                <BookOpen size={28} />
                            </div>
                            <h4>Foundation Classes</h4>
                            <p>Class V to X (All Subjects)</p>
                        </motion.div>

                        <motion.div className="course-card" variants={itemVariants}>
                            <div className="course-icon-wrapper">
                                <BookOpen size={28} />
                            </div>
                            <h4>Board Prep</h4>
                            <p>Class XI and XII (PCM & PCB)</p>
                        </motion.div>

                        <motion.div className="course-card" variants={itemVariants}>
                            <div className="course-icon-wrapper highlight">
                                <Target size={28} />
                            </div>
                            <h4>JEE Foundation</h4>
                            <p>Engineering Entrance Prep</p>
                        </motion.div>

                        <motion.div className="course-card" variants={itemVariants}>
                            <div className="course-icon-wrapper highlight">
                                <Users size={28} />
                            </div>
                            <h4>NEET Foundation</h4>
                            <p>Medical Entrance Prep</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
