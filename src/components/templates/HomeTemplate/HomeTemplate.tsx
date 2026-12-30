import LineTitle from '@/components/modules/LineTitle/LineTitle';
import HeroSection from './HeroSection/HeroSection';
import InfoSection from './InfoSection/InfoSection';
import SkilSection from './SkilSection/SkilSection';
import ProjectsSection from './ProjectsSection/ProjectsSection';

export default function HomeTemplate() {
    return (
        <div className="px-4 pb-16">
            <HeroSection />

            <InfoSection />

            <LineTitle title="Skills" id="skills" />

            <SkilSection />

            <LineTitle title="Latest Projects" />

            <ProjectsSection />
        </div>
    );
}
