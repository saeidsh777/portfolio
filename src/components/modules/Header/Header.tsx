import Logo from './Logo/Logo';
import Navbar from './Navbar/Navbar';
import MenuSection from './MenuSection/MenuSection';

export default function Header() {
    return (
        <header className="sticky top-0 inset-s-0 flex justify-between items-center h-18 lg:h-22.5 bg-background border-b border-zinc-200 z-10">
            <Logo />

            <Navbar />

            <MenuSection />
        </header>
    );
}
