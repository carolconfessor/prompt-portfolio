import { AboutHero } from '@/components/about/AboutHero';
import { ExperienceTimeline } from '@/components/about/ExperienceTimeline';
import { CareerProgress } from '@/components/about/CareerProgress';
import { SkillsGrid } from '@/components/about/SkillsGrid';
import { EducationTimeline } from '@/components/about/EducationTimeline';
import { ProfessionalValues } from '@/components/about/ProfessionalValues';
import { StatsSection } from '@/components/about/StatsSection';
import { Achievements } from '@/components/about/Achievements';
import { CallToAction } from '@/components/about/CallToAction';

export function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <AboutHero />

      {/* Professional Experience Timeline */}
      <ExperienceTimeline />

      {/* Career Evolution */}
      <CareerProgress />

      {/* Skills & Technologies */}
      <SkillsGrid />

      {/* Professional Values */}
      <ProfessionalValues />

      {/* Statistics */}
      <StatsSection />

      {/* Education */}
      <EducationTimeline />

      {/* Achievements */}
      <Achievements />

      {/* Call to Action */}
      <CallToAction />
    </main>
  );
}
