import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import SectionNav from "@/components/SectionNav";

import Hero from "@/components/sections/Hero";
import Trap from "@/components/sections/Trap";
import Evidence from "@/components/sections/Evidence";
import Zpd from "@/components/sections/Zpd";
import Bridge from "@/components/sections/Bridge";
import Birth from "@/components/sections/Birth";
import Architecture from "@/components/sections/Architecture";
import Modules from "@/components/sections/Modules";
import Sauce from "@/components/sections/Sauce";
import Build from "@/components/sections/Build";
import Verdict from "@/components/sections/Verdict";

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <SectionNav />
      <main>
        <Hero />
        <Trap />
        <Evidence />
        <Zpd />
        <Bridge />
        <Birth />
        <Architecture />
        <Modules />
        <Sauce />
        <Build />
        <Verdict />
      </main>
    </SmoothScroll>
  );
}
