import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import About from './components/About'
import SocialProof from './components/SocialProof'
import LeadMagnet from './components/LeadMagnet'
import Footer from './components/Footer'
import './index.css'

const WHATSAPP_NUMBER = "8319189884"
const WHATSAPP_MESSAGE = "hey Aspire Classes I want to join the classes "
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

function App() {
    return (
        <div className="app-container">
            {/* Hero Section */}
            <header className="hero-section">
                <div className="hero-overlay" />
                <div className="hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="badge">Best Coaching in Sagar</span>
                        <h1>Aspire Foundation Classes</h1>
                        <p className="subtitle">Outstanding Education at the Most Affordable Price.</p>
                        <p className="courses-snippet">JEE Focus • NEET Foundation • V to XII Classes</p>
                        <motion.a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="cta-button primary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Book a Free Demo <ArrowRight size={20} />
                        </motion.a>
                    </motion.div>
                </div>
            </header>

            {/* Main Sections */}
            <main>
                <About />
                <SocialProof />
                <LeadMagnet />
            </main>

            {/* Footer */}
            <Footer />

            {/* Floating WhatsApp Button */}
            <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="floating-whatsapp"
                aria-label="Chat on WhatsApp"
            >
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" />
            </a>
        </div>
    )
}

export default App
