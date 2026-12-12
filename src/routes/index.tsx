import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/HeroSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { profile } from "@/data/profile";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      project: search.project as string | undefined,
      experience: search.experience as string | undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Simon Rödig - Website" },
      { name: "description", content: profile.meta.description },
      { property: "og:title", content: profile.meta.ogTitle },
      { property: "og:description", content: profile.meta.ogDescription },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative z-[1] md:snap-y md:snap-proximity md:h-screen md:overflow-y-scroll text-ink no-scrollbar">
      <HeroSection />
      <ExperienceSection />
      <ProjectsSection />
    </main>
  );
}
