import { AboutDeck } from "@/components/retro/AboutDeck";
import { ContactDock } from "@/components/retro/ContactDock";
import { ExperienceBoot } from "@/components/retro/ExperienceBoot";
import { HeroStage } from "@/components/retro/HeroStage";
import { MarqueeStrip } from "@/components/retro/MarqueeStrip";
import { ProjectMagazine } from "@/components/retro/ProjectMagazine";
import { RetroNav } from "@/components/retro/RetroNav";
import { SkillsTerminal } from "@/components/retro/SkillsTerminal";
import { ReviewBoard } from "@/components/retro/ReviewBoard";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <RetroNav />
      <main>
        <HeroStage />
        <MarqueeStrip />
        <AboutDeck />
        <ProjectMagazine />
        <SkillsTerminal />
        <ExperienceBoot />
        <ReviewBoard />
        <ContactDock />
      </main>
    </div>
  );
}
