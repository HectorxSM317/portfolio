import { CentralStage } from "@/components/portfolio/CentralStage";
import ConceptsLearned from "@/components/portfolio/ConceptsLearned";
import MobileProjectFeed from "@/components/portfolio/MobileProjectFeed";
import Profile from "@/components/portfolio/Profile";
import ProjectCard from "@/components/portfolio/ProjectCard";
import SaltusSection from "@/components/portfolio/SaltusSection";
import { ProjectScrollHandler } from "@/components/portfolio/ProjectScrollHandler";

export default function PortfolioPage() {

  return (
    /* El contenedor principal */
    <main className="min-h-screen md:h-screen md:overflow-hidden flex flex-col p-4 md:p-6 bg-zinc-950 text-white">
      <ProjectScrollHandler />
      {/* Mobile View */}
      <div className="flex flex-col gap-6 md:hidden w-full pb-12">
        <div className="border border-zinc-800 rounded-2xl p-4 bg-zinc-900/20">
          <Profile />
        </div>
        <MobileProjectFeed />
        <div className="border border-zinc-800 rounded-2xl p-4 bg-zinc-900/20">
          <SaltusSection />
        </div>
      </div>
      {/* Desktop View */}
      <div className="hidden md:grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 flex-1 gap-2 md:h-full">

        {/* 1. Perfil */}
        <section
          className="md:col-span-3 md:row-span-3 rounded-2xl p-4 flex flex-col justify-center animate-fade-up"
          style={{ animationDelay: '0ms' }}
        >
          <Profile />
        </section>

        {/* 2. Conceptos */}
        <section
          className="md:col-span-6 md:row-span-1 rounded-2xl p-4 flex items-center animate-fade-up"
          style={{ animationDelay: '150ms' }}
        >
          <ConceptsLearned />
        </section>
        {/* 4. Project Card 1 (Vigía) */}
        <section
          className="md:col-span-3 md:row-span-2 rounded-2xl md:p-6 lg:p-0 animate-fade-up"
          style={{ animationDelay: '450ms' }}
        >
          <ProjectCard id="vigia" status="live" />
        </section>
        {/* 3. Central Stage */}
        <div
          className="md:col-span-6 md:row-span-5 rounded-2xl md:p-6 lg:p-0 animate-fade-up"
          style={{ animationDelay: '300ms' }}
        >
          <CentralStage />
        </div>

        {/* 5. Project Card 2 (Project 3) */}
        <div
          className="md:col-span-3 md:row-span-2 rounded-2xl md:p-6 lg:p-0 animate-fade-up"
          style={{ animationDelay: '600ms' }}
        >
          <ProjectCard id="project3" />
        </div>
        {/* 6. Saltus Section */}
        <div
          className="md:col-span-3 md:row-span-3 rounded-2xl p-4 animate-fade-up"
          style={{ animationDelay: '750ms' }}
        >
          <SaltusSection />
        </div>
        {/* 7. Project Card 3 (Project 4) */}
        <div
          className="md:col-span-3 md:row-span-2 rounded-2xl md:p-6 lg:p-0 animate-fade-up"
          style={{ animationDelay: '900ms' }}
        >
          <ProjectCard id="project4" />
        </div>
      </div>
    </main>
  );
}