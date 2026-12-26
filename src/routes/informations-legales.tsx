import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/common";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/informations-legales")({
  head: () => pageHead("Informations légales", "Éditeur et hébergement de Seynatura."),
  component: LegalNotice,
});

function LegalNotice() {
  return (
    <div className="space-y-5">
      <PageHeader title="Informations légales" subtitle="Éditeur, hébergement et contact" />
      <div role="alert" className="rounded-xl border border-wood/50 bg-accent/40 p-4 text-sm">
        <strong>Document à compléter avant ouverture commerciale.</strong> Les champs entre crochets doivent être remplacés par les informations exactes de l’éditeur et de l’hébergeur avant toute commercialisation.
      </div>
      <Panel title="Éditeur du service">
        <dl className="space-y-2 text-sm">
          <div><dt className="font-semibold">Nom de l’éditrice</dt><dd>Chloé Seynat</dd></div>
          <div><dt className="font-semibold">Forme juridique</dt><dd>[À COMPLÉTER]</dd></div>
          <div><dt className="font-semibold">Adresse du siège</dt><dd>[À COMPLÉTER]</dd></div>
          <div><dt className="font-semibold">SIREN / RCS</dt><dd>[À COMPLÉTER OU « NON APPLICABLE »]</dd></div>
          <div><dt className="font-semibold">Directrice de publication</dt><dd>Chloé Seynat</dd></div>
          <div><dt className="font-semibold">Contact</dt><dd>Formulaire « Nous contacter » accessible depuis le bas de chaque page.</dd></div>
        </dl>
      </Panel>
      <Panel title="Hébergement">
        <p className="text-sm">Application hébergée via Vercel. Adresse et coordonnées juridiques de l’hébergeur : [À COMPLÉTER À PARTIR DES CONDITIONS CONTRACTUELLES DE L’OFFRE UTILISÉE].</p>
        <p className="mt-2 text-sm">Données applicatives et authentification : Supabase. Région d’hébergement du projet : [À VÉRIFIER DANS LES PARAMÈTRES DU PROJET].</p>
      </Panel>
      <Panel title="Propriété intellectuelle">
        <p className="text-sm">Les éléments originaux de Seynatura (textes, identité visuelle, interface et contenus) sont protégés par les règles applicables de propriété intellectuelle. Les sources et droits associés aux contenus tiers doivent être respectés.</p>
      </Panel>
    </div>
  );
}
