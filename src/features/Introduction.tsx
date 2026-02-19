import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons"

import avatarImage from "/avatar.png"

import "./Introduction.css"

export function Introduction() {
    return (
        <section className="hero">
            <div className="introduction">
                <h1 className="introduction__name">
                    Kostas Alexopoulos
                </h1>
                <div className="introduction__role">
                    Software Engineer
                </div>
                <div className="introduction__nickname">
                    @souperk
                </div>
                <img
                    className="introduction__avatar"
                    src={avatarImage} alt="Avatar Picture"
                />
                <div className="introduction__links">
                    <a
                        className="introduction__link"
                        href="https://github.com/souperk"
                        target="_blank"
                    >
                        <FontAwesomeIcon className="introduction__logo" icon={faGithub}/>
                    </a>
                    <a
                        className="introduction__link"
                        href="https://www.linkedin.com/in/kostas-alexopoulos-3aab75120/"
                        target="_blank"
                    >
                        <FontAwesomeIcon className="introduction__logo" icon={faLinkedin}/>
                    </a>
                </div>
                <div className="introduction__description">
                    <p>
                        With over <strong>8 years of experience</strong> in full-stack
                        development, I specialize in building enterprise systems with
                        Python, Kotlin, TypeScript, and PostgreSQL. I focus on clean architecture,
                        strong testing practices, and infrastructure that scales.
                    </p>
                    <p>
                        I care deeply about code quality and team effectiveness — from
                        authoring design documents and mentoring engineers to driving
                        adoption of better tooling and practices across organizations.
                    </p>
                </div>
            </div>
        </section>
    )
}
