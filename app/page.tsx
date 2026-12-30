import type { Metadata } from "next";
import AboutTeaser from "@/components/home/AboutTeaser";
import Dashboards from "@/components/home/Dashboards";
import FeaturedScenes from "@/components/home/FeaturedScenes";
import Hero from "@/components/home/Hero";
import Process from "@/components/home/Process";
import ProjectCategories from "@/components/home/ProjectCategories";
import Services from "@/components/home/Services";
import { SEO } from "@/lib/metadata";
import { getProfilePhoto } from "@/lib/profile-photo";

export const metadata: Metadata = {
  title: { absolute: SEO.defaultTitle },
  description: SEO.description,
};

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedScenes />
      <ProjectCategories />
      <Dashboards />
      <Services />
      <Process />
      <AboutTeaser photo={getProfilePhoto()} />
    </>
  );
}
