import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="container">
                <div className="footer-content">
                    <Link href="/" className="logo">Byte<span className="text-gradient">magix</span>.</Link>

                    <nav className="footer-nav">
                        <Link href="/#services">Services</Link>
                        <Link href="/work">Work</Link>
                        <Link href="/#about">About</Link>
                        <Link href="/#contact">Contact</Link>
                    </nav>

                    <div className="social-links">
                        {/* Icons could go here */}
                    </div>
                </div>
                <div className="copyright">
                    &copy; 2026 Bytemagix Agency. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
