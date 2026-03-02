import { Link } from "@tanstack/react-router"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faGithub } from "@fortawesome/free-brands-svg-icons"

import "./Footer.css"

export function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <span>&copy; {new Date().getFullYear()} Kostas Alexopoulos</span>
                <nav className="footer-links">
                    <Link to="/home">Home</Link>
                    <Link to="/projects">Projects</Link>
                    <Link to="/blog">Blog</Link>
                    <Link to="/resume">Resume</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
                <a
                    className="footer-link-icon"
                    href="https://github.com/souperk"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                >
                    <FontAwesomeIcon icon={faGithub} />
                </a>
            </div>
        </footer>
    )
}
