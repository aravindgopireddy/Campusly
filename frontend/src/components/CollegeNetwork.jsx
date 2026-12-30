
// Campusly's vision for connecting multiple colleges
function CollegeNetwork() {
    return (
        <section className="college-network-section">

            {/* Section introduction */}
            <div className="network-heading">
                <span className="section-eyebrow">
                    ONE PLATFORM. MANY CAMPUSES.
                </span>

                <h2>
                    Your college is
                    <br />
                    <span>just the beginning.</span>
                </h2>

                <p>
                    From your campus to campuses everywhere.
                    Campusly brings student communities together
                    while keeping every college connected.
                </p>
            </div>

            {/* College community preview */}
            <div className="college-network-grid">

                <div className="college-network-card gprec-card">
                    <span className="college-status">
                        <span className="status-dot"></span>
                        STARTING COMMUNITY
                    </span>

                    <div className="college-monogram">G</div>

                    <h3>GPREC</h3>

                    <p>
                        G. Pulla Reddy Engineering College
                    </p>

                    <span className="college-location">
                        Kurnool · Andhra Pradesh
                    </span>
                </div>

                <div className="college-network-card future-card">
                    <span className="college-status">
                        FUTURE COMMUNITIES
                    </span>

                    <div className="college-monogram future-monogram">
                        +
                    </div>

                    <h3>More campuses.</h3>

                    <p>
                        A growing space for students
                        from colleges everywhere.
                    </p>

                    <span className="college-location">
                        BUILT TO EXPAND
                    </span>
                </div>

            </div>

            <div className="network-footer">
                <span>01 CAMPUS</span>
                <span>ONE SHARED STUDENT EXPERIENCE</span>
                <span>∞ POSSIBILITIES</span>
            </div>

        </section>
    );
}

export default CollegeNetwork;
