import MainNav from "./main-nav";
import ResumeButton from "./resume-button";
import { SiteLogo } from "./site-logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-13 max-w-5xl items-center justify-between px-4">
        <SiteLogo />
        <MainNav />
        <ResumeButton />
      </div>
    </header>
  );
}
