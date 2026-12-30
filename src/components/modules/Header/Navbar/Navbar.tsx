import NavLink from '../NavLink/NavLink';

export default function Navbar() {
    return (
        <nav className="hidden lg:block">
            <ul className="flex items-center gap-8">
                <li>
                    <NavLink href="/" title="HOME" />
                </li>
                <li>
                    <NavLink href="/projects" title="PROJECTS" />
                </li>
            </ul>
        </nav>
    );
}
