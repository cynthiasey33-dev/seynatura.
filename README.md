# Seynatura

Application web de jardinage en français : suivi des plantes, plan du jardin, diagnostic simple du sol, bibliothèque botanique, journal, calendrier mensuel, rappels et diagnostic des symptômes.

- **Application en production :** https://seynatura.vercel.app
- **Dépôt source :** https://github.com/cynthiasey33-dev/seynatura.
- **Hébergement :** Vercel
- **Authentification, synchronisation et base botanique :** Supabase
- **Paiement Premium :** Stripe Checkout et webhook

## Fonctionnalités

- Gestion des plantes, de leur exposition, de leur emplacement et de leur arrosage.
- Plan du jardin avec positionnement manuel des plantes.
- Diagnostic indicatif de la texture, du drainage et du pH du sol.
- Calendrier mensuel avec tâches, rappels d'arrosage, saisons, équinoxes, solstices, Sainte-Catherine et phases lunaires facultatives.
- Journal d'observations avec photos.
- Diagnostic guidé des symptômes des plantes.
- Export et import JSON des données.
- Sauvegarde locale et synchronisation cloud sur le compte de l'utilisateur.

## Bibliothèque botanique

Le catalogue contient 200 entrées :
- 80 plantes d'intérieur
- 40 agrumes
- 40 plantes aromatiques
- 40 rosiers

Les 200 fiches sont publiées dans le catalogue. Sept fiches conservent une mention « (à approfondir) » sur la toxicité lorsque les sources disponibles ne permettent pas de conclure avec certitude ; elles ne sont donc pas présentées comme garanties sans danger.

Les fiches détaillées sont servies par la fonction Supabase authentifiée `premium-library`, après vérification d'un abonnement actif.

## Premium et paiements

- Offre mensuelle de lancement : **0,99 € TTC / mois**, sans engagement.
- Les formules annuelle et à vie restent désactivées tant qu'elles ne sont pas configurées.
- La création de session passe par `create-checkout`.
- Les abonnements sont synchronisés par `stripe-webhook`.
- Le portail client Stripe permet de mettre à jour le moyen de paiement, consulter les factures et résilier à la fin de la période payée ; il est servi par `create-portal-session`.

Ne jamais enregistrer de clé Stripe, de clé Supabase secrète ou de secret webhook dans Git. Les secrets restent dans les paramètres Supabase Edge Functions.

## Développement

Scripts disponibles :

- `bun run dev`
- `bun run build`
- `bun run lint`
- `bun run test`

Le fichier `src/lib/storage.ts` conserve une validation rétrocompatible des sauvegardes locales. Toute évolution du modèle doit préserver les sauvegardes existantes.
