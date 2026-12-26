import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/common";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/conditions")({
  head: () => pageHead("Conditions d’utilisation et de vente", "Conditions du service Seynatura et de l’offre Premium."),
  component: Terms,
});

function Terms() {
  return (
    <div className="space-y-5">
      <PageHeader title="Conditions d’utilisation" subtitle="Service Seynatura et offre Premium" />
      <div role="alert" className="rounded-xl border border-wood/50 bg-accent/40 p-4 text-sm">
        <strong>Projet de conditions à valider avant toute vente.</strong> L’identité du vendeur, les coordonnées de réclamation, les modalités de rétractation et les informations de médiation doivent être complétées et adaptées à la situation juridique de l’éditeur.
      </div>
      <Panel title="Objet du service">
        <p className="text-sm">Seynatura est un carnet numérique de jardin permettant de suivre des plantes, de noter des observations, de planifier des tâches et de consulter des informations botaniques. Les conseils de culture sont indicatifs et ne remplacent pas l’avis d’un professionnel.</p>
      </Panel>
      <Panel title="Compte et sauvegarde">
        <p className="text-sm">L’utilisateur est responsable de l’exactitude des informations fournies pour son compte et de la confidentialité de ses identifiants. Le carnet est conservé localement sur l’appareil ; la synchronisation nécessite un compte connecté. Il est recommandé d’exporter régulièrement une sauvegarde depuis le profil.</p>
      </Panel>
      <Panel title="Offre Premium">
        <p className="text-sm">Le projet d’offre Premium prévoit un abonnement mensuel à 0,99 € TTC. Le prix, la périodicité, la date de facturation, les modalités de renouvellement automatique, les conditions de résiliation et les éventuelles taxes doivent être confirmés dans le parcours de commande avant l’ouverture des ventes.</p>
        <p className="mt-2 text-sm">Les paiements sont opérés par Stripe. La gestion et la résiliation de l’abonnement sont accessibles via le portail de facturation lorsqu’il est disponible.</p>
      </Panel>
      <Panel title="Rétractation et réclamations">
        <p className="text-sm">Les règles applicables aux contrats conclus à distance et à la fourniture de contenu ou service numérique doivent être déterminées selon le parcours de commande réellement proposé. Les informations précontractuelles, le formulaire de rétractation lorsqu’il est requis et les modalités de consentement à l’exécution immédiate doivent être affichés avant validation de la commande.</p>
        <p className="mt-2 text-sm">Vendeur : [IDENTITÉ ET ADRESSE À COMPLÉTER]. Réclamations : formulaire « Nous contacter » accessible en bas de chaque page. Médiateur de la consommation compétent : [À DÉSIGNER ET À COMPLÉTER SI APPLICABLE].</p>
      </Panel>
      <Panel title="Disponibilité et responsabilité">
        <p className="text-sm">L’éditeur met en œuvre des moyens raisonnables pour maintenir le service, sans garantir une disponibilité ininterrompue. L’utilisateur reste responsable de vérifier les besoins de ses plantes et de prendre les précautions nécessaires, notamment en présence d’enfants ou d’animaux.</p>
      </Panel>
      <Panel title="Droit applicable">
        <p className="text-sm">[DROIT APPLICABLE, JURIDICTION ET MÉCANISME DE RÈGLEMENT AMIABLE À VALIDER ET COMPLÉTER SELON LE STATUT DE L’ÉDITEUR ET LE DROIT DE LA CONSOMMATION.]</p>
      </Panel>
    </div>
  );
}
