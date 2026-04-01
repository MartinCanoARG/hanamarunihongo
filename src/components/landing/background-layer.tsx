import { siteContent } from "@/content/site-content";

export function BackgroundLayer() {
  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 bg-cover bg-[center_top] bg-no-repeat sm:bg-center"
        style={{ backgroundImage: `url(${siteContent.backgroundImage})` }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-[linear-gradient(180deg,rgba(250,247,242,0.95),rgba(250,247,242,0.8),rgba(250,247,242,0.92))] sm:bg-[linear-gradient(180deg,rgba(250,247,242,0.88),rgba(250,247,242,0.7),rgba(250,247,242,0.88))]"
      />
    </>
  );
}
