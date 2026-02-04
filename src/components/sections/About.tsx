const About = () => {
    return (
        <section id="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-content fade-in-up">
                        <span className="section-eyebrow">Who We Are</span>
                        <h2>Engineers of <br /> <span className="text-gradient">Digital Excellence</span></h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            Founded in 2024, Bytemagix arose from a simple belief: software should be beautiful, robust, and
                            impactful.
                            We don't just write code; we solve complex business problems with elegant technical solutions.
                        </p>
                        <p>
                            Our team currently operates remotely, collaborating with clients worldwide to deliver products
                            that stand the test of time.
                        </p>

                        <div className="about-stats">
                            <div className="stat-item">
                                <h4>50+</h4>
                                <p>Projects Delivered</p>
                            </div>
                            <div className="stat-item">
                                <h4>3 Years</h4>
                                <p>Avg. Client Retention</p>
                            </div>
                        </div>
                    </div>
                    <div className="about-image fade-in-up stagger-2">
                        {/* Abstract representation of code/team */}
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Team collaborating"
                            style={{ borderRadius: '16px', opacity: 0.8 }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
