import { Link } from "@tanstack/react-router"

import "./Footer.css"

export function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <span>&copy; {new Date().getFullYear()} Kostas Alexopoulos</span>
                <nav className="footer-links">
                    <Link to="/home">Home</Link>
                    <Link to="/projects">Projects</Link>
                    <Link to="/resume">Resume</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
            </div>
        </footer>
    )
}
