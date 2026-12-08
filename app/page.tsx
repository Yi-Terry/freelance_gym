import { AboutOwner } from "@/components/home/AboutOwner";
import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { Locations } from "@/components/home/Locations";
import { Merch } from "@/components/home/Merch";
import { PricingPlans } from "@/components/home/PricingPlans";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PricingPlans />
      <Locations />
      <AboutOwner />
      <Merch />
      <CtaBand />
    </>
  );
}
