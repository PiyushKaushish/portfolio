import { GameProvider } from "@/components/site/game";
import { BootScreen } from "@/components/site/boot-screen";
import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Experience } from "@/components/site/experience";
import { RequestLab } from "@/components/site/request-lab";
import { JobQueue } from "@/components/site/job-queue";
import { Projects } from "@/components/site/projects";
import { Stack } from "@/components/site/stack";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { CommandPalette } from "@/components/site/command-palette";
import { Bots } from "@/components/site/bots";
import { Hud } from "@/components/site/hud";

export default function Home() {
  return (
    <GameProvider>
      <BootScreen />
      <Nav />
      <main id="main">
        <Hero />
        <Experience />
        <RequestLab />
        <JobQueue />
        <Projects />
        <Stack />
        <Contact />
      </main>
      <Footer />
      <Bots />
      <Hud />
      <CommandPalette />
    </GameProvider>
  );
}
