import { Contact } from "@/components/home/Contact";
import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { MeetTrainer } from "@/components/home/MeetTrainer";
import { Merch } from "@/components/home/Merch";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MeetTrainer />
      <Merch />
      <Contact />
      <CtaBand />
    </>
  );
}
