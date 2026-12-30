
// Campusly footer component
function Footer() {
    return (
        <footer className="footer">

            {/* Brand information */}
            <div className="footer-brand">
                <h2>Campusly<span>.</span></h2>
                <p>One campus. One community.</p>
            </div>

            {/* Footer navigation */}
            <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#features">Features</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
            </div>

            {/* Copyright information */}
            <div className="footer-bottom">
                <p>© 2026 Campusly. All rights reserved.</p>
            </div>

        </footer>
    );
}

export default Footer;
