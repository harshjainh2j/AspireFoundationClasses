const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="footer-container">
                <div className="footer-brand">
                    <h3>Aspire Foundation Classes</h3>
                    <p>Best Educational Institute in Sagar</p>
                </div>
                <div className="footer-links">
                    <p>&copy; {new Date().getFullYear()} Aspire Foundation Classes. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
