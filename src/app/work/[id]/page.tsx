import { projects } from '@/data/projects';
import Link from 'next/link';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr';

export const generateStaticParams = async () => {
    return projects.map((project) => ({
        id: project.id,
    }));
};

export default async function ProjectDetail({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const project = projects.find((p) => p.id === id);

    if (!project) {
        return (
            <main style={{ paddingTop: '120px', minHeight: '100vh', textAlign: 'center' }}>
                <div className="container">
                    <h1>Project Not Found</h1>
                    <Link href="/work" className="btn btn-primary" style={{ marginTop: '20px' }}>
                        Back to Work
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main style={{ paddingTop: '100px', paddingBottom: '100px' }}>
            <div className="container">
                <Link href="/work" className="btn-text" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '40px', color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={20} /> Back to Work
                </Link>

                <div className="project-header fade-in-up">
                    <span className="section-eyebrow">{project.category}</span>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>{project.title}</h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '800px' }}>
                        {project.description}
                    </p>
                </div>

                <div
                    className="project-hero fade-in-up stagger-1"
                    style={{
                        width: '100%',
                        height: '500px',
                        background: project.gradient,
                        borderRadius: '24px',
                        marginTop: '60px',
                        marginBottom: '80px',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    {/* Image placeholder */}
                </div>

                <div className="project-content" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '80px' }}>
                    <div className="fade-in-up stagger-2">
                        <h3 style={{ marginBottom: '24px' }}>Overview</h3>
                        <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '40px' }}>
                            {project.longDescription}
                        </p>

                        <h3 style={{ marginBottom: '24px' }}>Key Features</h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {project.features.map((feature, idx) => (
                                <li key={idx} style={{
                                    padding: '16px 0',
                                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px'
                                }}>
                                    <span style={{ color: 'var(--primary)' }}>•</span> {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="fade-in-up stagger-3">
                        <div style={{
                            background: 'rgba(255,255,255,0.03)',
                            padding: '40px',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <h4 style={{ marginBottom: '24px' }}>Technologies</h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                {project.technologies.map((tech, idx) => (
                                    <span key={idx} style={{
                                        background: 'rgba(255,255,255,0.1)',
                                        padding: '8px 16px',
                                        borderRadius: '100px',
                                        fontSize: '0.875rem'
                                    }}>
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div style={{ marginTop: '40px' }}>
                                <button className="btn btn-primary" style={{ width: '100%' }}>
                                    Visit Live Site
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
