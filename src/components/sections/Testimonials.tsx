import { Quotes } from '@phosphor-icons/react';

const Testimonials = () => {
    return (
        <section id="testimonials">
            <div className="container">
                <div className="section-header">
                    <span className="section-eyebrow">Client Love</span>
                    <h2>Trusted by <span className="text-gradient">Visionaries</span></h2>
                </div>

                <div className="testimonials-grid">
                    <div className="testimonial-card">
                        <div className="quote-icon"><Quotes size={32} /></div>
                        <p className="testimonial-text">
                            "Bytemagix completely transformed our digital presence. The new platform is faster, sleeker, and
                            our conversion rates have doubled."
                        </p>
                        <div className="client-info">
                            <strong>Sarah Jenkins</strong>
                            <span>CTO, FinTech Sol</span>
                        </div>
                    </div>
                    <div className="testimonial-card">
                        <div className="quote-icon"><Quotes size={32} /></div>
                        <p className="testimonial-text">
                            "Rare combination of design flair and technical depth. They delivered a complex SaaS product 2
                            weeks ahead of schedule."
                        </p>
                        <div className="client-info">
                            <strong>David Chen</strong>
                            <span>Founder, TaskFlow</span>
                        </div>
                    </div>
                    <div className="testimonial-card">
                        <div className="quote-icon"><Quotes size={32} /></div>
                        <p className="testimonial-text">
                            "Professional, transparent, and incredibly talented. The team understood our vision from day one
                            and executed perfectly."
                        </p>
                        <div className="client-info">
                            <strong>Elena Rodriguez</strong>
                            <span>Director, Luxe Fashion</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
