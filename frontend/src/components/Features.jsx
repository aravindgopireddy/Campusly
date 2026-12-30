
function Features() {
    return (
        <section className="features-section" id="features">

            {/* Section introduction */}
            <div className="features-heading">
                <span className="section-eyebrow">
                    MORE THAN A SOCIAL NETWORK
                </span>

                <h2>
                    Everything happening.
                    <br />
                    <span>All in one campus.</span>
                </h2>

                <p>
                    Your people, your interests and your opportunities.
                    Campus life starts here.
                </p>
            </div>

            {/* Three main feature cards */}
            <div className="features-grid">

                {/* Campus Feed */}
                <div className="feature-card feature-feed">
                    <div className="feature-card-top">
                        <span className="feature-label">01 / COMMUNITY</span>
                        <span className="feature-symbol">↗</span>
                    </div>

                    <div className="feature-card-content">
                        <span className="feature-emoji">✳</span>

                        <h3>Your campus, in real time.</h3>

                        <p>
                            Discover conversations, updates and
                            stories from your student community.
                        </p>

                        <div className="feed-topics">
                            <span>✳ Campus Updates</span>
                            <span>💬 Discussions</span>
                            <span>♧ Student Life</span>
                        </div>
                    </div>

                    <div className="feed-preview">
                        <span className="feed-avatar">A</span>

                        <div>
                            <strong>Campus conversations</strong>
                            <p>Something exciting is happening...</p>
                        </div>

                        <span className="feed-dot"></span>
                    </div>
                </div>

                {/* Student Connections */}
                <div className="feature-card feature-people">
                    <div className="feature-card-top">
                        <span className="feature-label">02 / CONNECTIONS</span>
                        <span className="feature-symbol">↗</span>
                    </div>

                    <div className="feature-card-content">
                        <span className="feature-emoji">◉</span>

                        <h3>Find your kind of people.</h3>

                        <p>
                            Meet students, discover shared interests
                            and build meaningful connections.
                        </p>

                        <div className="people-tags">
                            <span>Creators</span>
                            <span>Developers</span>
                            <span>Dreamers</span>
                        </div>
                    </div>
                </div>

                {/* Study Collaboration */}
                <div className="feature-card feature-study">
                    <div className="feature-card-top">
                        <span className="feature-label">03 / COLLABORATION</span>
                        <span className="feature-symbol">↗</span>
                    </div>

                    <div className="feature-card-content">
                        <span className="feature-emoji">✎</span>

                        <h3>Better together.</h3>

                        <p>
                            Find study partners, share knowledge
                            and grow together.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Features;
