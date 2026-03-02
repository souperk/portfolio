import { useState } from "react"
import { Link, useRouterState } from "@tanstack/react-router"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faHouse, faFolderOpen, faPenToSquare, faFileLines, faEnvelope } from "@fortawesome/free-solid-svg-icons"
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core"

import avatarImage from "/avatar.webp"

import "./Navigation.css"

const navItems: { title: string; to: string; icon: IconDefinition }[] = [
    { title: "Home", to: "/home", icon: faHouse },
    { title: "Projects", to: "/projects", icon: faFolderOpen },
    { title: "Blog", to: "/blog", icon: faPenToSquare },
    { title: "Resume", to: "/resume", icon: faFileLines },
    { title: "Contact", to: "/contact", icon: faEnvelope },
]

function useCurrentPageTitle(): string {
    const pathname = useRouterState({ select: (s) => s.location.pathname })
    const match = navItems.find((item) => pathname.startsWith(item.to))
    return match?.title ?? ""
}

export function Navigation() {
    const [isOpen, setIsOpen] = useState(false)
    const currentPageTitle = useCurrentPageTitle()

    const handleLinkClick = () => {
        setIsOpen(false)
    }

    return (
        <nav className="navigation">
            <button
                className="hamburger"
                onClick={() => setIsOpen(true)}
                aria-expanded={isOpen}
                aria-label="Open navigation menu"
            >
                <span className="hamburger-line" />
                <span className="hamburger-line" />
                <span className="hamburger-line" />
            </button>
            <span className="nav-title">{currentPageTitle}</span>

            {/* Desktop: inline links */}
            <div className="nav-links-desktop">
                {navItems.map((item) => (
                    <Link
                        key={item.to}
                        to={item.to}
                        className="navigation-item"
                        activeProps={{ "data-active": "" }}
                        activeOptions={{ includeSearch: false, exact: false }}
                        onClick={handleLinkClick}
                    >
                        {item.title}
                    </Link>
                ))}
            </div>

            {/* Mobile: full-screen drawer */}
            <div
                className={`drawer-backdrop ${isOpen ? "drawer-backdrop--open" : ""}`}
                onClick={() => setIsOpen(false)}
            />
            <div className={`nav-drawer ${isOpen ? "nav-drawer--open" : ""}`}>
                <div className="nav-drawer__header">
                    <div className="nav-drawer__profile">
                        <img className="nav-drawer__avatar" src={avatarImage} alt="Avatar" />
                        <span className="nav-drawer__title">Kostas Alexopoulos</span>
                    </div>
                    <button
                        className="nav-drawer__close"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close navigation menu"
                    >
                        &#x2715;
                    </button>
                </div>
                <div className="nav-drawer__links">
                    {navItems.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            className="drawer-item"
                            activeProps={{ "data-active": "" }}
                            activeOptions={{ includeSearch: false, exact: false }}
                            onClick={handleLinkClick}
                        >
                            <FontAwesomeIcon icon={item.icon} className="drawer-item__icon" />
                            {item.title}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}
