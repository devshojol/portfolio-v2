"use client";

import AnalogClock from "@/components/Design/AnalogClock";
import AuroraGradient from "@/components/Design/AuroraGradient";
import DesignCursor from "@/components/Design/DesignCursor";
import FolderButton from "@/components/Design/FolderButton";
import Fun from "@/components/Design/Fun";
import GsapAnimation from "@/components/Design/GsapAnimation/GsapAnimation";
import Navbar from "@/components/Design/Navbar";
import Office from "@/components/Design/Office/Office";
import ProfileCard from "@/components/Design/ProfileCard";
import Projects from "@/components/Design/Projects";
import Sword from "@/components/Design/Sword/Sword";

/** Route for `/design`: a desktop-style playground with a clock, profile card and draggable folders that open demos. */
const Design = () => {
  return (
    <main className="cursor-hidden relative h-full max-h-screen min-h-screen w-full overflow-hidden">
      <AuroraGradient />
      {/* <MeshGradient /> */}
      {/* <MountainBackdrop /> */}
      <DesignCursor />

      <Navbar />

      <div className="flex justify-end px-10 md:px-20">
        <AnalogClock size={120} showDigital={false} smooth={false} />
      </div>

      <FolderButton className="absolute top-100 left-100 z-10" name="Projects">
        <Projects />
      </FolderButton>
      <FolderButton className="absolute bottom-50 left-100 z-10" name="Fun">
        {<Fun />}
      </FolderButton>
      <FolderButton className="absolute right-100 bottom-50 z-10" name="Office Explore">
        <Office />
      </FolderButton>
      <FolderButton className="absolute top-100 right-100 z-10" name="GSAP Animations">
        <GsapAnimation />
      </FolderButton>
      <FolderButton className="absolute top-60 left-1/2 z-10" name="Sword">
        <Sword />
      </FolderButton>
      <ProfileCard />
    </main>
  );
};

export default Design;
