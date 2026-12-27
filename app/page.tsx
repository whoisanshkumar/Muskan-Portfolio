import { Nav } from "@/components/Nav";
import { CustomCursor } from "@/components/CustomCursor";
import { Intro } from "@/components/Intro";
import { Hero } from "@/components/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Posters } from "@/components/sections/Posters";
import { Motion } from "@/components/sections/Motion";
import { Websites } from "@/components/sections/Websites";
import { Tshirts } from "@/components/sections/Tshirts";
import { Contact } from "@/components/sections/Contact";
import { Closing } from "@/components/sections/Closing";
import {
  getArtworks,
  getCategories,
  getMotionPieces,
  getSiteContent,
  getSkills,
  getTshirts,
  getWebsites,
} from "@/lib/data/queries";

// Revalidate content periodically so Supabase edits appear without a redeploy.
export const revalidate = 60;

export default async function HomePage() {
  const [site, skills, categories, artworks, motionPieces, websites, tshirts] =
    await Promise.all([
      getSiteContent(),
      getSkills(),
      getCategories(),
      getArtworks(),
      getMotionPieces(),
      getWebsites(),
      getTshirts(),
    ]);

  // Structured data (Person) for SEO.
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.hero.name
      .split(" ")
      .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
      .join(" "),
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://muskan-portfolio-sepia.vercel.app",
    email: `mailto:${site.contact.email}`,
    description: site.hero.tagline,
    jobTitle: "Designer & Developer",
    sameAs: site.contact.socials.map((s) => s.href),
    knowsAbout: skills.map((s) => s.name),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <a id="main" />
      <Nav />
      <CustomCursor />
      <Intro />

      <main>
        <Hero content={site.hero} />
        <About content={site.about} />
        <Skills skills={skills} />

        {/* Work — each section has its own personality */}
        <div id="work">
          <Posters artworks={artworks} categories={categories} />
          <Motion pieces={motionPieces} />
          <Websites websites={websites} />
          <Tshirts tshirts={tshirts} />
        </div>

        <Contact content={site.contact} />
      </main>

      <Closing content={site.closing} />
    </>
  );
}
