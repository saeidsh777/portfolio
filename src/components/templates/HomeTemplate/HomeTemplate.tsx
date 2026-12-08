import LineTitle from '@/components/modules/LineTitle/LineTitle';
import HeroSection from './HeroSection/HeroSection';
import InfoSection from './InfoSection/InfoSection';

export default function HomeTemplate() {
    return (
        <div className="px-4">
            <HeroSection />

            <InfoSection/>

            <LineTitle title="Skills" />
        </div>
    );
}
