import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales — Jean.T" },
      { name: "description", content: "Éditeur, hébergeur et données personnelles du site Jean.T." },
    ],
  }),
  component: LegalNotice,
});

function Block({ title, children }: { title: string; children: ReactNode }): ReactNode {
  return (
    <section className="mt-10 space-y-2 leading-relaxed text-foreground/80">
      <h2 className="font-display text-xl font-bold text-foreground">{title}</h2>
      {children}
    </section>
  );
}

function Contact(): ReactNode {
  return (
    <a className="underline" href="mailto:contact@jean-t.fr">
      contact@jean-t.fr
    </a>
  );
}

function LegalNotice(): ReactNode {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-sm sm:text-base">
      <Link to="/" className="underline">
        Retour à l'accueil
      </Link>
      <h1 className="mt-8 font-display text-3xl font-extrabold">Mentions légales</h1>

      <Block title="Éditeur du site">
        <p>PALERME Garry, entrepreneur individuel (EI), nom commercial Rakoun Klub.</p>
        <p>Jean.T est la marque de vêtements de l'entreprise.</p>
        <p>1 Lotissement Immeuble Sud Jarry, ZAC de Houelbourg, 97122 Baie-Mahault, Guadeloupe.</p>
        <p>SIREN 804 671 444, immatriculé au RCS de Pointe-à-Pitre.</p>
        <p>Numéro de TVA intracommunautaire : FR79804671444.</p>
        <p>
          Contact : <Contact />
        </p>
        <p>Directeur de la publication : Garry PALERME.</p>
      </Block>

      <Block title="Hébergeur">
        <p>Lovable Labs Incorporated, 1111B South Governors Avenue, Dover, DE 19904, États-Unis.</p>
        <p>Adresse dans l'Union européenne : Lovable Labs Sweden AB, Regeringsgatan 25, 111 53 Stockholm, Suède.</p>
        <p>Contact : support@lovable.dev</p>
      </Block>

      <Block title="Données personnelles">
        <p>
          Les formulaires de pré-réservation et de sondage sont gérés avec le service Tally. Les
          informations saisies servent à étudier le projet Jean.T et à vous informer de son lancement.
        </p>
        <p>
          L'affichage du site fait appel à Google Fonts (polices) et à ipapi.co (ville approximative
          affichée en haut de page). Ces services reçoivent votre adresse IP.
        </p>
        <p>
          Pour accéder à vos données, les corriger ou les faire supprimer, écrivez à <Contact />. Vous
          pouvez aussi saisir la CNIL (cnil.fr).
        </p>
      </Block>
    </main>
  );
}
