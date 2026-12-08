import { Hero } from '@/components/Hero';
import { CaseStudies } from '@/components/CaseStudies';
import { OtherProjects } from '@/components/OtherProjects';
import { Experience } from '@/components/Experience';
import { Stack } from '@/components/Stack';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <CaseStudies />
      <OtherProjects />
      <Experience />
      <Stack />
      <Contact />
    </main>
  );
}
