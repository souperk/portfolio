import { Link } from "@tanstack/react-router"

import "./Navigation.css"

export function Navigation() {
    return (
        <div className="navigation">
            <NavigationItem title="Home" to="/home"/>
            {/*<NavigationItem title="About" to="/about"/>*/}
            {/*<NavigationItem title="Articles" to="/articles"/>*/}
            <NavigationItem title="Projects" to="/projects"/>
            <NavigationItem title="Resume" to="/resume"/>
            <NavigationItem title="Contact" to="/contact"/>
        </div>
    )
}

export interface NavigationItemProps {
    title: string
    to: string
}

export function NavigationItem({ title, to }: NavigationItemProps) {
    return (
        <Link
            to={to}
            className="navigation-item"
            activeProps={{ "data-active": "" }}
            activeOptions={{ includeSearch: false, exact: false }}
        >
            {title}
        </Link>
    )
}
