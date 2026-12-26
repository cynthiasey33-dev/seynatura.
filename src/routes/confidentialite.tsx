import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/common";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/confidentialite")({
  head: () => pageHead("Confidentialité", "Données personnelles et confidentialité sur Seynatura."),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="space-y-5">
      <PageHeader title="Confidentialité" subtitle="Données personnelles et fonctionnement du service" />
      <div role="alert" className="rounded-xl border border-wood/50 bg-accent/40 p-4 text-sm">
        <strong>Politique à finaliser avant commercialisation.</strong> Les coordonnées complètes du responsable de traitement, les durées de conservation et les garanties applicables aux transferts internationaux doivent être confirmées avant commercialisation.
      </div>
      <Panel title="Responsable du traitement">
        <p className="text-sm">Chloé Seynat. Pour toute demande relative aux données personnelles, utilisez le formulaire « Nous contacter » accessible en bas de chaque page.</p>
      </Panel>
      <Panel title="Données traitées">
        <ul className="list-disc space-y-2 pl-5 text-sm">
          <li>Compte : adresse e-mail et identifiant de compte lorsque vous créez un compte ou vous connectez.</li>
          <li>Carnet de jardin : plantes, emplacements, expositions, notes, observations, tâches et préférences que vous saisissez.</li>
          <li>Abonnement : informations de statut et identifiants techniques nécessaires à la gestion de l’accès Premium. Le paiement est traité par Stripe ; Seynatura ne reçoit pas les numéros complets de carte bancaire.</li>
          <li>Données techniques strictement nécessaires au fonctionnement, à la sécurité et au diagnostic des erreurs.</li>
        </ul>
      </Panel>
      <Panel title="Stockage et synchronisation">
        <p className="text-sm">Le carnet est conservé dans le stockage local du navigateur sur l’appareil utilisé. Si vous vous connectez, une copie de synchronisation de votre carnet est enregistrée dans Supabase afin de retrouver vos données sur vos appareils. La synchronisation est déclenchée après vos modifications et peut également être lancée depuis votre profil.</p>
        <p className="mt-2 text-sm">Les paiements et abonnements Premium sont gérés par Stripe selon ses propres conditions et sa politique de confidentialité. Le projet de base de données Supabase est hébergé dans la région eu-west-1 (Union européenne). Le déploiement applicatif Vercel utilise actuellement la région iad1 (États-Unis) pour son exécution serveur. Les transferts éventuels hors de l’Espace économique européen et les garanties contractuelles applicables doivent être documentés avant commercialisation.</p>
      </Panel>
      <Panel title="Finalités et bases légales">
        <ul className="list-disc space-y-2 pl-5 text-sm">
          <li>Fournir le carnet de jardin, les fonctionnalités demandées et la synchronisation : exécution du service demandé.</li>
          <li>Gérer l’abonnement Premium et les paiements : exécution du contrat.</li>
          <li>Protéger le service et prévenir les abus : intérêt légitime, sous réserve de mise en balance.</li>
          <li>Mesures d’audience ou prospection non indispensables : uniquement après vérification des outils utilisés et recueil du consentement lorsque la loi l’exige.</li>
        </ul>
      </Panel>
      <Panel title="Durées de conservation">
        <p className="text-sm">Les durées exactes doivent être définies par catégorie de données avant lancement : compte, carnet synchronisé, facturation, journaux de sécurité et demandes adressées au support. [DURÉES À COMPLÉTER ET À VALIDER].</p>
      </Panel>
      <Panel title="Vos droits">
        <p className="text-sm">Dans les conditions prévues par le RGPD, vous pouvez demander l’accès, la rectification, l’effacement, la limitation, la portabilité ou vous opposer à certains traitements. Adressez votre demande au moyen du formulaire « Nous contacter ». Vous pouvez également introduire une réclamation auprès de la CNIL.</p>
        <p className="mt-2 text-sm">Vous pouvez exporter votre carnet au format JSON depuis votre profil. Depuis le même écran, un utilisateur connecté peut demander la suppression définitive de son compte après confirmation par son mot de passe et saisie du mot « SUPPRIMER ». La suppression efface le compte d’authentification, les données personnelles synchronisées associées et les copies locales Seynatura présentes sur l’appareil utilisé. Les éventuelles obligations légales de conservation de certaines données de facturation doivent être respectées. La suppression de l’application seule n’efface pas une copie synchronisée.</p>
      </Panel>
      <Panel title="Cookies et stockage local">
        <p className="text-sm">Seynatura utilise le stockage local du navigateur pour conserver le carnet et une copie de secours. Le service utilise également un service worker pour mettre en cache certaines ressources de l’application. La liste exhaustive des cookies, traceurs et services tiers doit être vérifiée avant publication.</p>
      </Panel>
    </div>
  );
}
