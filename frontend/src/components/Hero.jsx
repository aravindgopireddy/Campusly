
// Campusly's redesigned landing page hero
function Hero() {
    return (
        <section className="hero" id="home">

            {/* Main hero content */}
            <div className="hero-content">

                <div className="hero-badge">
                    <span className="hero-badge-dot"></span>
                    STARTING AT GPREC · EXPANDING EVERYWHERE
                </div>

                <h1>
                    Your campus.
                    <br />
                    Your people.
                    <br />
                    <span>Your world.</span>
                </h1>

                <p className="hero-description">
                    Meet students, discover opportunities,
                    share ideas and make your college life
                    more meaningful.
                </p>

                <div className="hero-actions">
                    <a href="#features" className="hero-primary-btn">
                        Explore Campusly ↗
                    </a>

                    <a href="#about" className="hero-secondary-btn">
                        Discover our vision
                    </a>
                </div>

                <div className="hero-note">
                    <span>✳</span>
                    Built for students. Ready for every campus.
                </div>

            </div>

            {/* Campus community preview */}
            <div className="hero-visual">

                <div className="hero-visual-glow"></div>

                <div className="hero-preview">

                    <div className="preview-top">
                        <span className="preview-logo">
                            campusly<span>.</span>
                        </span>
                        <span className="preview-live">
                            ● CAMPUS LIVE
                        </span>
                    </div>

                    <div className="preview-heading">
                        <p>YOUR CAMPUS, CONNECTED</p>
                        <h2>What's happening<br />around you?</h2>
                    </div>

                    <div className="preview-post">
                        <div className="preview-avatar">A</div>
                        <div>
                            <strong>Campus Community</strong>
                            <p>New connections start here.</p>
                        </div>
                    </div>

                    <div className="preview-tags">
                        <span>✳ Study together</span>
                        <span>↗ Find opportunities</span>
                    </div>

                    <div className="preview-footer">
                        <span>GPREC COMMUNITY</span>
                        <span>01 / YOUR CAMPUS</span>
                    </div>

                </div>

                <div className="hero-floating-card">
                    <span>✦</span>
                    <div>
                        <strong>Find your people.</strong>
                        <p>Your campus is full of possibilities.</p>
                    </div>
                </div>

            </div>

        </section>
    );
}

export default Hero;
