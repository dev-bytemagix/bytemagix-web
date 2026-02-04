const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-bg"></div>
            <div className="container">
                <div className="hero-content">
                    <span className="hero-eyebrow">Creative Software Agency</span>
                    <h1>We Craft Digital <br /> <span className="text-gradient">Experiences</span> That Matter</h1>
                    <p className="hero-desc">
                        Bytemagix helps bold companies build future-ready websites, apps, and digital products. We blend
                        top-tier engineering with premium design.
                    </p>
                    <div className="cta-group">
                        <a href="#work" className="btn btn-primary">View Our Work</a>
                        <a href="#contact" className="btn btn-outline">Contact Us</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
