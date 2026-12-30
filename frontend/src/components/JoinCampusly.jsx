// Final invitation for students to join Campusly
function JoinCampusly() {
    return (
        <section className="join-campusly-section">
            <div className="join-campusly-content">
                <span className="join-eyebrow">
                    YOUR CAMPUS STORY STARTS HERE
                </span>

                <h2>
                    Don't just attend college.
                    <br />
                    <span>Be part of it.</span>
                </h2>

                <p>
                    Meet people, share ideas, find study partners,
                    and discover everything happening around
                    your campus.
                </p>

                <a href="/register" className="join-campusly-button">
                    Join Campusly
                    <span>↗</span>
                </a>

                <small>
                    Starting at GPREC. Built for every campus.
                </small>
            </div>

            <div className="join-campusly-decoration">
                <div className="join-orbit orbit-one"></div>
                <div className="join-orbit orbit-two"></div>
                <div className="join-center">
                    C
                </div>
                <span className="orbit-label label-one">CONNECT</span>
                <span className="orbit-label label-two">DISCOVER</span>
                <span className="orbit-label label-three">GROW</span>
            </div>
        </section>
    );
}

export default JoinCampusly;