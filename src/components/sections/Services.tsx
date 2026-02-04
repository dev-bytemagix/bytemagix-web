import { PaintBrush, Code, DeviceMobile, Rocket } from '@phosphor-icons/react';

const Services = () => {
    return (
        <section id="services">
            <div className="container">
                <div className="section-header fade-in-up">
                    <span className="section-eyebrow">Our Expertise</span>
                    <h2>High-Impact <span className="text-gradient">Services</span></h2>
                    <p>We provide end-to-end digital solutions, from conceptual design to scalable engineering.</p>
                </div>

                <div className="services-grid">
                    <div className="service-card fade-in-up stagger-1">
                        <div className="service-icon"><PaintBrush size={32} /></div>
                        <h3>UI/UX Design</h3>
                        <p>User-centric design that looks stunning and works seamlessly across all devices.</p>
                    </div>
                    <div className="service-card fade-in-up stagger-2">
                        <div className="service-icon"><Code size={32} /></div>
                        <h3>Web Development</h3>
                        <p>Fast, secure, and scalable websites built with the latest technologies.</p>
                    </div>
                    <div className="service-card fade-in-up stagger-3">
                        <div className="service-icon"><DeviceMobile size={32} /></div>
                        <h3>Mobile Apps</h3>
                        <p>Native and cross-platform mobile applications for iOS and Android.</p>
                    </div>
                    <div className="service-card fade-in-up stagger-4">
                        <div className="service-icon"><Rocket size={32} /></div>
                        <h3>Digital Strategy</h3>
                        <p>Data-driven strategies to grow your brand and reach your target audience.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
