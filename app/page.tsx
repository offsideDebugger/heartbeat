import { MeSection } from "@/components/me-section";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <a href="#me" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main className="w-full  max-w-[44rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <MeSection />
        <div className="my-20 border-t border-border sm:my-28" />
        <ProjectsSection />
      </main>
    </div>
  );
}
