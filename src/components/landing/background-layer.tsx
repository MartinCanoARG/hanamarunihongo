import { siteContent } from "@/content/site-content";

export function BackgroundLayer() {
  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${siteContent.backgroundImage})` }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-[linear-gradient(180deg,rgba(250,247,242,0.82),rgba(250,247,242,0.66),rgba(250,247,242,0.86))]"
      />
    </>
  );
}
