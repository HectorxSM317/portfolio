import { CentralStage } from "@/components/landing/centralStage";
import ConceptsLearned from "@/components/landing/conceptsLearned";
import MobileProjectFeed from "@/components/landing/mobileProjectFeed";
import Profile from "@/components/landing/profile";
import ProjectCard from "@/components/landing/projectCard";
import SaltusSection from "@/components/landing/saltusSection";
export default function PortfolioPage() {

  return (
    /* El contenedor principal */
    <main className="min-h-screen md:h-screen md:overflow-hidden flex flex-col p-4 md:p-6 bg-zinc-950 text-white">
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
        <section className="md:col-span-3 md:row-span-3  rounded-2xl p-4 flex flex-col justify-center">
          <Profile />
        </section>
        <section className="md:col-span-6 md:row-span-1  rounded-2xl p-4 flex items-center">
          <ConceptsLearned />
        </section>
        <section className="md:col-span-3 md:row-span-2  rounded-2xl">
          <ProjectCard id="vigia" />
        </section>

        {/* Caja 4: Contacto (Derecha media) */}
        <div className="md:col-span-6 md:row-span-5  rounded-2xl p-6">
          <CentralStage />
        </div>

        {/* Caja 5: Métricas (Abajo izquierda) */}
        <div className="md:col-span-3 md:row-span-2  rounded-2xl">
          <ProjectCard id="project3" />
        </div>
        {/* Caja 6: Proyecto 1 */}
        <div className="md:col-span-3 md:row-span-3  rounded-2xl p-4">
          <SaltusSection />
        </div>
        {/* Caja 8: Proyecto 3 */}
        <div className="md:col-span-3 md:row-span-2  rounded-2xl">
          <ProjectCard id="project4" />
        </div>
      </div>
    </main>
  );
}