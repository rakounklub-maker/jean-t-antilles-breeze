import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight, Droplets, ShieldCheck, Sun, Thermometer, Wind } from "lucide-react";
import logoAsset from "@/assets/jean-t-logo.jpg.asset.json";
import frontBackAsset from "@/assets/jean-t-avant-arriere.png.asset.json";
import sidesAsset from "@/assets/jean-t-cotes.png.asset.json";
import prototypeMovementAsset from "@/assets/jean-t-prototype-recu.mp4.asset.json";
import prototypeMovementPoster from "@/assets/jean-t-prototype-recu-poster.jpg.asset.json";
import femaleMovementAsset from "@/assets/jean-t-femme-mouvement.mp4.asset.json";
import femaleMovementPoster from "@/assets/jean-t-femme-mouvement-poster.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jean.T — Respirant. Durable. Pensé pour la chaleur." },
      {
        name: "description",
        content:
          "Le débardeur technique conçu pour les journées sous le soleil antillais. Réservez votre place avant le lancement.",
      },
      { property: "og:title", content: "Jean.T — Pensé pour la chaleur" },
      {
        property: "og:description",
        content: "Le débardeur technique conçu pour la chaleur et l'humidité des Antilles.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useReveal(): void {
  useEffect(() => {
    document.documentElement.classList.add("reveal-ready");
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    items.forEach((el) => {
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
    };
  }, []);
}

function Logo({ className = "" }: { className?: string }): ReactNode {
  return (
    <img
      src={logoAsset.url}
      alt="Jean.T"
      width={456}
      height={471}
      className={`inline-block h-auto mix-blend-multiply ${className}`}
    />
  );
}

function Eyebrow({ children }: { children: ReactNode }): ReactNode {
  return (
    <p className="font-display text-[0.7rem] font-medium uppercase tracking-[0.35em] text-muted-foreground">
      {children}
    </p>
  );
}

function Index(): ReactNode {
  useReveal();
  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      <Hero />
      <ProductMovement />
      <ProductFrontBack />
      <ProductAngles />
      <Problem />
      <Solution />
      <Preorder />
      <Footer />
    </main>
  );
}

function useGeoLocation(): string {
  const [location, setLocation] = useState("Guadeloupe · 16°N");
  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((r) => r.json())
      .then((data: { city?: string; latitude?: number }) => {
        if (data.city !== undefined && data.city !== "" && data.latitude !== undefined) {
          const lat = Math.round(Math.abs(data.latitude));
          const dir = data.latitude >= 0 ? "N" : "S";
          setLocation(`${data.city} · ${String(lat)}°${dir}`);
        }
        return null;
      })
      .catch(() => {});
  }, []);
  return location;
}

function Hero(): ReactNode {
  const geoLocation = useGeoLocation();
  return (
    <section className="relative isolate flex flex-col">
      <header className="flex items-center justify-between px-6 pt-6 sm:px-10">
        <Logo className="-my-6 w-28" />
        <span className="font-display text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
          {geoLocation}
        </span>
      </header>

      <div className="mx-auto w-full max-w-3xl px-6 py-12 sm:px-10 lg:py-20 text-center">
        <div className="min-w-0">
          <div className="reveal">
            <Eyebrow>Débardeur technique <span className="whitespace-nowrap">Édition 01</span></Eyebrow>
          </div>
          <h1 className="reveal mt-6 font-display text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl xl:text-6xl whitespace-nowrap">
            Vous avez chaud&nbsp;?
          </h1>
          <p className="reveal mt-6 mx-auto max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            J'ai besoin de respirer
          </p>
          <div className="reveal mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#precommande"
              className="group inline-flex h-14 shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-primary px-8 font-display text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Je veux le mien
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <span className="text-sm text-muted-foreground">
              Lancement bientôt · pièces limitées
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 border-t border-foreground/10 text-center font-display text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
        <span className="py-5">32°C</span>
        <span className="border-x border-foreground/10 py-5">85% HR</span>
        <span className="py-5">0 compromis</span>
      </div>
    </section>
  );
}

function ProductFrontBack(): ReactNode {
  return (
    <section aria-label="Débardeur Jean.T, vues avant et arrière" className="px-6 pt-16 sm:px-10 sm:pt-24">
      <figure className="mx-auto max-w-4xl">
        <img
          src={frontBackAsset.url}
          alt="Débardeur Jean.T blanc sans mannequin, vue avant et vue arrière"
          width={1536}
          height={1024}
          loading="lazy"
          className="block h-auto w-full"
        />
        <figcaption className="mt-4 grid grid-cols-2 text-center font-display text-sm uppercase tracking-[0.25em] text-muted-foreground">
          <span>Avant</span>
          <span>Arrière</span>
        </figcaption>
      </figure>
    </section>
  );
}

function ProductAngles(): ReactNode {
  return (
    <section aria-labelledby="product-angles-title" className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2
          id="product-angles-title"
          className="reveal mb-10 font-display text-4xl font-bold leading-[1.05] sm:text-5xl text-center"
        >
          Vue à 360°
        </h2>
        <img
          src={sidesAsset.url}
          alt="Débardeur Jean.T blanc, vues du côté droit et du côté gauche"
          width={1536}
          height={1024}
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
    </section>
  );
}

function ProductVideo({
  className = "",
  label,
  src,
  poster,
}: {
  className?: string;
  label: string;
  src: string;
  poster: string;
}): ReactNode {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (video === null) {
      return () => {
        // No player was mounted, so no observer needs cleanup.
      };
    }
    video.muted = true;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void video.play().catch(() => {
              // Keep the poster visible when the device blocks autoplay.
            });
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
    };
  }, [src]);

  return (
    <video
      key={src}
      ref={videoRef}
      aria-label={label}
      autoPlay
      muted
      loop
      playsInline
      controls={false}
      preload="metadata"
      poster={poster}
      width={720}
      height={1280}
      className={className}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

function ProductMovement(): ReactNode {
  return (
    <section aria-labelledby="product-movement-title" className="bg-muted px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto grid max-w-[832px] grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8">
          <figure className="mx-auto w-full max-w-[400px]">
            <ProductVideo
              label="Débardeur Jean.T porté par un homme, vues arrière et avant"
              src={prototypeMovementAsset.url}
              poster={prototypeMovementPoster.url}
              className="block aspect-[9/16] h-auto w-full object-contain"
            />
            <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-foreground/10 pt-4 font-display text-sm">
              <span>Porté au masculin</span>
              <span className="text-muted-foreground">Arrière / avant</span>
            </figcaption>
          </figure>
          <figure className="mx-auto w-full max-w-[400px]">
            <ProductVideo
              label="Débardeur Jean.T porté par une femme, vues avant et arrière en extérieur"
              src={femaleMovementAsset.url}
              poster={femaleMovementPoster.url}
              className="block aspect-[9/16] h-auto w-full object-contain"
            />
            <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-foreground/10 pt-4 font-display text-sm">
              <span>Porté au féminin</span>
              <span className="text-muted-foreground">Avant / arrière</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

const problems = [
  { icon: Thermometer, text: "La chaleur accablante dès 8h du matin" },
  { icon: Droplets, text: "Les vêtements qui collent et ne respirent pas" },
  { icon: Sun, text: "Rien sur le marché n'est fait pour NOUS" },
];

function Problem(): ReactNode {
  return (
    <section className="bg-ink px-6 py-24 text-ink-foreground sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <h2 className="reveal mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl text-center mx-auto">
          Vous connaissez cette sensation&nbsp;?
        </h2>
        <div className="mt-16 grid gap-px overflow-hidden rounded-sm bg-ink-foreground/10 sm:grid-cols-3">
          {problems.map(({ icon: Icon, text }, i) => (
            <div
              key={text}
              className="reveal bg-ink p-8 sm:p-10"
              style={{ transitionDelay: `${String(i * 120)}ms` }}
            >
              <div className="flex items-center justify-between">
                <Icon className="size-7 text-glacier" strokeWidth={1.25} />
                <span className="font-display text-xs text-ink-foreground/40">0{i + 1}</span>
              </div>
              <p className="mt-12 font-display text-xl font-medium leading-snug">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const benefits = [
  {
    icon: Wind,
    title: "Respirant",
    text: "Tissu technique à haute respirabilité l'air circule vous restez frais",
    tone: "bg-glacier",
  },
  {
    icon: ShieldCheck,
    title: "Durable",
    text: "Couleurs stables matière résistante aux lavages répétés",
    tone: "bg-muted",
  },
];

function Solution(): ReactNode {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="reveal font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Créé pour vous
          </h2>
          <p className="reveal font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl sm:text-right">
            Utile pour vous
          </p>
        </div>

        <div className="mt-20 grid gap-4 sm:grid-cols-2">
          {benefits.map(({ icon: Icon, title, text, tone }, i) => (
            <article
              key={title}
              className={`reveal group relative flex min-h-80 flex-col justify-between overflow-hidden rounded-sm p-8 ${tone}`}
              style={{ transitionDelay: `${String(i * 120)}ms` }}
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-6xl font-extrabold text-foreground/10">
                  0{i + 1}
                </span>
                <Icon
                  className="size-8 transition-transform duration-500 group-hover:rotate-12"
                  strokeWidth={1.25}
                />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight">{title}</h3>
                <p className="mt-3 leading-relaxed text-foreground/75">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Preorder(): ReactNode {
  return (
    <section
      id="precommande"
      className="relative isolate overflow-hidden bg-ink px-6 py-24 text-ink-foreground sm:px-10 sm:py-36"
    >
      <div
        aria-hidden
        className="absolute -right-32 -top-32 -z-10 size-[30rem] rounded-full bg-glacier/20 blur-3xl"
      />
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="reveal mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Soyez parmi les premiers
          </h2>
          <p className="reveal mt-6 max-w-md text-lg leading-relaxed text-ink-foreground/70">
            Jean.T n'est pas encore disponible à la vente. Pré-réserver pour être prévenu en avant-première dès le lancement.
          </p>
        </div>

        <div className="reveal flex w-fit flex-col items-center self-end">
          <a
            href="https://tally.so/r/rDAee2"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-glacier px-8 font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink transition-transform hover:-translate-y-0.5"
          >
            Pré-réservation
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="https://tally.so/r/WJzG0a"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-fit items-center gap-3 rounded-full border border-ink-foreground/40 px-8 py-4 font-display text-sm font-medium text-ink-foreground transition-transform hover:-translate-y-0.5"
          >
            Donnez votre avis (2 min)
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer(): ReactNode {
  return (
    <footer className="bg-sand px-6 py-16 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1 text-sm text-foreground/70">
          <p>© 2026 Jean.T Guadeloupe</p>
          <p>Site en cours de développement Lancement bientôt</p>
        </div>
        <nav aria-label="Informations" className="flex flex-wrap gap-6 text-sm text-foreground/70">
          <a className="underline" href="mailto:contact@jean-t.fr">
            contact@jean-t.fr
          </a>
          <Link className="underline" to="/mentions-legales">
            Mentions légales
          </Link>
        </nav>
      </div>
    </footer>
  );
}
