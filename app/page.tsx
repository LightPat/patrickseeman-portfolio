import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import SecondaryProjects from "@/components/SecondaryProjects";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <Skills />
      <SecondaryProjects />
    </>
  );
}
