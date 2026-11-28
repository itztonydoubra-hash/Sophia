import Hero from '../components/home/Hero';
import TrustSection from '../components/home/TrustSection';
import TreatmentsGrid from '../components/home/TreatmentsGrid';
import TeamPreview from '../components/home/TeamPreview';
import Testimonials from '../components/home/Testimonials';
import NervousSection from '../components/home/NervousSection';
import EmergencyBanner from '../components/home/EmergencyBanner';
import FAQPreview from '../components/home/FAQPreview';
import BookingCTA from '../components/home/BookingCTA';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustSection />
      <TreatmentsGrid />
      <TeamPreview />
      <Testimonials />
      <NervousSection />
      <EmergencyBanner />
      <FAQPreview />
      <BookingCTA />
    </main>
  );
}
