import { SiteShell } from "@/components/SiteShell";
import { Hero } from "@/components/sections/Hero";
import { ShowReel } from "@/components/sections/ShowReel";
import { BuildSequence } from "@/components/sections/BuildSequence";
import { About } from "@/components/sections/About";
import { Gallery } from "@/components/sections/Gallery";
import { Together } from "@/components/sections/Together";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { getProjects } from "@/lib/db";

// Re-fetch projects from Supabase at most once a minute (ISR)
export const revalidate = 60;

export default async function Home() {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.featured);

  return (
    <SiteShell>
      <Hero />
      <ShowReel projects={featured.length ? featured : projects.slice(0, 4)} />
      <BuildSequence />
      <About />
      <Gallery projects={projects} />
      <Together />
      <Process />
      <Contact />
    </SiteShell>
  );
}
