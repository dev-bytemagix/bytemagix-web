'use client';

import { useState, useEffect } from 'react';
import { List, X } from '@phosphor-icons/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const headerStyle = {
        background: isScrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(10, 10, 10, 0.8)',
        boxShadow: isScrolled ? '0 4px 30px rgba(0, 0, 0, 0.1)' : 'none',
    };

    const isHome = pathname === '/';

    return (
        <header className="main-header" style={headerStyle}>
            <div className="container nav-container">
                <Link href="/" className="logo">Byte<span className="text-gradient">magix</span>.</Link>

                <nav>
                    <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                        <li>
                            <Link
                                href={isHome ? "#services" : "/#services"}
                                className="nav-link"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/work"
                                className="nav-link"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Work
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={isHome ? "#about" : "/#about"}
                                className="nav-link"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                About
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={isHome ? "#testimonials" : "/#testimonials"}
                                className="nav-link"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Reviews
                            </Link>
                        </li>
                    </ul>
                </nav>

                <Link href={isHome ? "#contact" : "/#contact"} className="btn btn-primary">Start a Project</Link>

                <div className="mobile-toggle" onClick={toggleMobileMenu}>
                    {isMobileMenuOpen ? <X size={32} /> : <List size={32} />}
                </div>
            </div>
        </header>
    );
};

export default Header;
