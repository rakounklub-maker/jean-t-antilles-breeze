# Jean T Antilles Breeze

Crée un site web premium pour la marque Jean.T — un débardeur technique conçu pour la chaleur des Antilles (Guadeloupe).

## Identité de la marque
- **Nom** : Jean.T
- **Slogan** : "Respirant. Durable. Pensé pour la chaleur."
- **Positionnement** : Vêtement technique haut de gamme, élégant, conçu spécifiquement pour les personnes vivant dans des environnements chauds et humides
- **Ton** : Premium, minimaliste, moderne — comme un mix entre une marque de sportswear premium (Nike Tech) et une marque de lifestyle tropical

## Design — TRÈS IMPORTANT
Le site doit être visuellement INCOMPARABLE à ce qui existe déjà sur le marché. Pas de template générique. Objectif : que le visiteur comprenne en 3 secondes que c'est une marque sérieuse et premium.

**Palette de couleurs** :
- Fond principal : Blanc pur (#FFFFFF) ou blanc cassé très léger
- Texte principal : Noir profond (#0A0A0A)
- Accent : Bleu glacier / bleu ciel très doux (#B8D4E8) — évoque fraîcheur et respiration
- Accent secondaire : Beige sable chaud (#E8DDD0) — évoque la chaleur tropicale
- Typographie : Police élégante et moderne (Inter ou Montserrat pour les titres, clean pour le body)

**Style visuel** :
- Espaces blancs généreux, respiration visuelle
- Sections avec contrastes forts (blanc / noir / accent)
- Animations subtiles au scroll (fade-in des sections)
- Design mobile-first (la majorité des visiteurs seront sur téléphone en Guadeloupe)

## Structure du site (une seule page — scroll)

### Section 1 — HERO
- Logo Jean.T en grand (texte stylisé avec la police du logo : élégante, cursive pour Jean et .T en majuscule)
- Slogan en dessous : "Respirant. Durable. Pensé pour la chaleur."
- Sous-titre : "Le débardeur technique conçu pour les journées sous le soleil antillais."
- Bouton CTA principal : "Je veux le mien →" (ancre vers section précommande)
- Fond : blanc avec une image de fond subtile (gradient ou texture légère évoquant la chaleur)

### Section 2 — LE PROBLÈME
Titre : "Vous connaissez cette sensation ?"
3 blocs côte à côte (icônes + texte) :
- 🌡️ "La chaleur accablante dès 8h du matin"
- 💧 "Les vêtements qui collent et ne respirent pas"
- 😤 "Rien sur le marché n'est fait pour NOUS"

### Section 3 — LA SOLUTION
Titre : "Jean.T a été créé pour vous."
Texte : "Pendant que les autres marques créent des vêtements pour des salles de sport climatisées, Jean.T conçoit un débardeur pensé pour la réalité antillaise : chaleur, humidité, mouvement."
3 avantages en blocs visuels :
- **Respirant** : Tissu technique à haute respirabilité — l'air circule, vous restez frais
- **Coupe posturale** : Maintien du dos et des épaules, confort toute la journée
- **Durable** : Couleurs stables, matière résistante aux lavages répétés

### Section 4 — PRÉCOMMANDE (formulaire)
Titre : "Soyez parmi les premiers."
Sous-titre : "Jean.T n'est pas encore disponible à la vente. Laissez votre prénom et email pour être prévenu en avant-première dès le lancement."
**Formulaire avec 2 champs** :
- Prénom (texte, obligatoire)
- Email (email, obligatoire)
- Bouton : "Je réserve ma place →"
Message de confirmation après soumission : "✅ Merci ! Vous serez parmi les premiers informés du lancement de Jean.T. À très bientôt !"
**Important** : stocker les données prénom + email dans une base de données (Supabase) avec timestamp

### Section 5 — FOOTER
- Logo Jean.T
- "© 2026 Jean.T — Guadeloupe"
- "Site en cours de développement — Lancement bientôt"

## Technique
- Site en français uniquement
- Mobile-first (Guadeloupe = majorité mobile)
- Formulaire de précommande connecté à Supabase pour stocker prénom + email + date
- Animations scroll subtiles (fade-in)
- Pas de navigation complexe — tout en scroll
- Performance optimale (chargement rapide)

Le résultat doit donner l'impression d'une vraie marque premium internationale, pas d'un projet amateur.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://jean-t-antilles-breeze.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/86359cfa-fc04-4e95-b2d9-aec41517a2f5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
