import Link from 'next/link';
import { projects } from '@/data/projects';

const Work = () => {
    return (
        <section id="work">
            <div className="container">
                <div className="section-header fade-in-up">
                    <span className="section-eyebrow">Selected Works</span>
                    <h2>We Build <span className="text-gradient">Future</span></h2>
                    <p>A glimpse into the digital products we've crafted for our partners.</p>
                </div>

                <div className="work-grid">
                    {projects.map((project, index) => (
                        <div key={project.id} className={`work-item fade-in-up stagger-${index + 1}`}>
                            <Link href={`/work/${project.id}`}>
                                <div className="work-bg" style={{ background: project.gradient }}></div>
                                <div className="work-overlay">
                                    <span className="work-category">{project.category}</span>
                                    <h3 className="work-title">{project.title}</h3>
                                    <p>{project.description}</p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
