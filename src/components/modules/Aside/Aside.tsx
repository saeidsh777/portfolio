import { BiLogoGmail } from 'react-icons/bi';
import { FaGithub, FaLinkedinIn, FaTelegramPlane } from 'react-icons/fa';
import RouteName from './RouteName/RouteName';

export default function Aside() {
    return (
        <aside className="hidden lg:grid grid-rows-2 justify-around items-center w-18 lg:w-22.5 border-e border-zinc-200 h-full shrink-0 bg-background">
            <div>
                <RouteName />
            </div>

            <div className="flex flex-col gap-4 text-foreground">
                <a
                    href="https://linkedin.com/in/saeid-shojaei-a8724a233"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-green transition-all"
                >
                    <FaLinkedinIn className="text-2xl" />
                </a>

                <a
                    href="https://github.com/saeidsh777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-green transition-all"
                >
                    <FaGithub className="text-2xl" />
                </a>

                <a
                    href="https://t.me/saeidshojaei777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-green transition-all"
                >
                    <FaTelegramPlane className="text-2xl" />
                </a>

                <a
                    href="mailto:saeidshojaei71@gmail.com"
                    className="hover:text-green transition-all"
                >
                    <BiLogoGmail className="text-2xl" />
                </a>
            </div>
        </aside>
    );
}
