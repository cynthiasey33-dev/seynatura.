# Préparation de la publication App Store — Seynatura

## Fiche App Store proposée

- **Nom :** Seynatura — Carnet de jardin
- **Sous-titre :** Le compagnon de votre jardin
- **Slogan :** Cultiver le vivant.
- **Catégorie principale :** Style de vie
- **Catégorie secondaire :** Références
- **Langue principale :** Français
- **Description :**

Seynatura vous accompagne au fil des saisons pour organiser et faire grandir votre jardin.

**Votre jardin, à portée de main**
- Enregistrez vos plantes et leurs emplacements.
- Organisez votre jardin et notez l’exposition de chaque plante.
- Retrouvez vos observations et l’évolution de vos plantations dans votre journal.

**Un calendrier vivant**
- Suivez les tâches du mois et les rappels d’entretien.
- Repérez les saisons, les équinoxes et les solstices.
- Consultez les phases lunaires et les repères traditionnels du jardinage.

**Une bibliothèque botanique**
- Parcourez 200 fiches de plantes : plantes d’intérieur, agrumes, aromatiques et rosiers.
- Retrouvez les informations utiles pour mieux connaître vos végétaux.
- Accédez aux fiches détaillées avec l’offre Premium.

**Gardez le fil**
- Retrouvez vos données sur votre appareil.
- Créez un compte pour synchroniser votre carnet.
- Exportez vos données depuis votre profil.

Seynatura : cultiver le vivant, à votre rythme.

- **Mots-clés proposés :** jardin, plantes, botanique, potager, fleurs, entretien, calendrier, arrosage, rosiers, agrumes, aromatiques, jardinage
- **URL marketing :** https://seynatura.vercel.app
- **URL d’assistance :** https://seynatura.vercel.app (le formulaire « Nous contacter » doit être opérationnel avant soumission)
- **URL de confidentialité :** https://seynatura.vercel.app/confidentialite

## État technique constaté

- Le site web de production existe et répond.
- L’application actuelle est une application web TanStack Start / Vite hébergée sur Vercel.
- Le dépôt ne contient pas encore de projet Xcode ni de dossier iOS natif.
- Les icônes actuelles sont en SVG ; l’App Store exige une icône d’application au format raster adapté.
- Les pages légales contiennent encore des champs à compléter.
- Le formulaire de contact est développé côté application, mais la clé Resend et un expéditeur vérifié ne sont pas configurés.
- Les abonnements Stripe ne doivent pas être considérés comme validés sur iOS : les achats numériques dans une app iOS doivent être conçus selon les règles de paiement Apple applicables. Ne pas publier le paiement Stripe web dans une app iOS sans validation de conformité.

## Travaux indispensables avant soumission

1. Concevoir une vraie version iOS avec une expérience native utile, et pas un simple site emballé dans une WebView.
2. Ajouter et tester le projet iOS, les permissions et les fonctionnalités natives nécessaires.
3. Produire l'icône App Store 1024 × 1024 et les captures d'écran iPhone réelles.
4. Finaliser les mentions légales, les conditions de vente, la politique de confidentialité et les durées de conservation.
5. Rendre le formulaire de contact opérationnel et tester la réception.
6. Définir les règles de vente Premium sur iOS et implémenter le mode de paiement accepté par Apple.
7. Créer la fiche App Store Connect, remplir les informations de confidentialité, l'âge, les catégories et les coordonnées de support.
8. Tester l'app sur appareil réel via TestFlight, puis soumettre à l'examen Apple.

## Dépendance côté propriétaire

La distribution publique nécessite un compte Apple Developer Program actif, une identité légale vérifiée, l'acceptation des contrats et la validation finale de l'application par Apple. L'inscription est personnelle : le vendeur affiché sera le nom légal du titulaire si le compte est individuel. Les identifiants Apple et les paiements doivent rester sous le contrôle de la propriétaire.

**Aucune publication App Store n'est déclarée effectuée tant qu'Apple n'a pas approuvé la version et qu'elle n'est pas disponible publiquement.**
