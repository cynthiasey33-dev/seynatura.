# Seynatura — configuration du paiement Premium

Le code des fonctions de paiement est déployé dans Supabase, mais aucun paiement ne peut être encaissé tant que le compte Stripe, les produits/prix et les secrets ne sont pas configurés.

## Produits Stripe à créer

Créer trois prix dans Stripe et conserver leurs identifiants price_... :
- abonnement mensuel ;
- abonnement annuel ;
- achat à vie (paiement unique).

Les montants restent à définir dans le compte Stripe. Ils ne sont volontairement pas codés en dur dans l'application.

## Secrets Supabase à configurer

Dans les secrets du projet Supabase, ajouter :
- STRIPE_SECRET_KEY : clé secrète Stripe du mode choisi ;
- STRIPE_WEBHOOK_SECRET : secret de signature du webhook ;
- STRIPE_PRICE_MONTHLY : identifiant du prix mensuel ;
- STRIPE_PRICE_YEARLY : identifiant du prix annuel ;
- STRIPE_PRICE_LIFETIME : identifiant du prix à vie ;
- APP_URL : https://seynatura.vercel.app.

Ne jamais placer ces valeurs dans le code client, GitHub ou une conversation.

## Webhook Stripe

Créer un endpoint webhook Stripe vers :
https://mcomcklpjvjldydiphpd.supabase.co/functions/v1/stripe-webhook

Événements à envoyer :
- customer.subscription.created
- customer.subscription.updated
- customer.subscription.deleted
- checkout.session.completed

La fonction vérifie la signature Stripe, associe l'achat à l'utilisateur via les métadonnées user_id, puis met à jour public.user_entitlements. Les accès Premium sont lus côté serveur par premium-library.

## Parcours de paiement

1. L'utilisateur doit être connecté à Seynatura.
2. Le client appelle create-checkout avec un plan autorisé.
3. Supabase vérifie l'identité et crée une session Stripe Checkout.
4. Stripe redirige vers l'application.
5. Le webhook valide le paiement et actualise les droits.
6. La bibliothèque Premium n'est servie qu'après vérification de ces droits.

## Fonctions Supabase

- premium-library : verify_jwt=true
- create-checkout : verify_jwt=true
- stripe-webhook : verify_jwt=false, car l'authentification est faite par la signature Stripe.

## Vérifications avant ouverture commerciale

- Configurer les secrets Stripe et les trois identifiants de prix.
- Enregistrer le webhook et vérifier sa livraison avec Stripe.
- Effectuer un achat test mensuel et un achat test à vie.
- Vérifier l'activation, le renouvellement, le retard de paiement et la résiliation.
- Tester l'accès Premium avec un compte gratuit et un compte abonné.
