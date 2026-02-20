import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons"
import { Link } from "@tanstack/react-router"

import avatarImage from "/avatar.webp"

import "./Introduction.css"

export function Introduction() {
    return (
        <section className="hero">
            <div className="introduction">
                <h1 className="introduction__name">
                    Kostas Alexopoulos
                </h1>
                <div className="introduction__role">
                    Senior Software Engineer | Python, Kotlin, TypeScript
                </div>
                <div className="introduction__nickname">
                    @souperk
                </div>
                <img
                    className="introduction__avatar"
                    src={avatarImage}
                    alt="Kostas Alexopoulos"
                    width={256}
                    height={256}
                />
                <div className="introduction__links">
                    <a
                        className="introduction__link"
                        href="https://github.com/souperk"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                    >
                        <FontAwesomeIcon className="introduction__logo" icon={faGithub}/>
                    </a>
                    <a
                        className="introduction__link"
                        href="https://www.linkedin.com/in/kostas-alexopoulos-3aab75120/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile"
                    >
                        <FontAwesomeIcon className="introduction__logo" icon={faLinkedin}/>
                    </a>
                </div>
                <div className="introduction__ctas">
                    <Link to="/resume" className="cta-button cta-button--primary">View Resume</Link>
                    <Link to="/contact" className="cta-button cta-button--outline">Get in Touch</Link>
                </div>
                <div className="introduction__description">
                    <p>
                        8 years building enterprise systems. I care about clean architecture,
                        strong testing, and making teams more effective.
                    </p>
                </div>
            </div>
        </section>
    )
}
