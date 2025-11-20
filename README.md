# Formulaire d'Inscription React avec Tests E2E Cypress

Un projet de démonstration d'un formulaire d'inscription moderne construit avec React, Shadcn UI et testé avec Cypress pour garantir une expérience utilisateur fiable et sans bugs.

## 📋 Table des matières

- [Technologies utilisées](#technologies-utilisées)
- [Structure du projet](#structure-du-projet)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Lancement de l'application](#lancement-de-lapplication)
- [Tests avec Cypress](#tests-avec-cypress)
- [Fonctionnement du formulaire](#fonctionnement-du-formulaire)
- [Architecture des tests E2E](#architecture-des-tests-e2e)
- [Bonnes pratiques](#bonnes-pratiques)
- [Contribution](#contribution)

## 🚀 Technologies utilisées

### React
Framework JavaScript pour la création d'interfaces utilisateur interactives et réactives. React permet de construire des composants réutilisables et de gérer l'état de l'application de manière efficace.

### Shadcn UI
Bibliothèque de composants UI accessible et personnalisable, construite sur Radix UI et Tailwind CSS. Shadcn UI fournit des composants prêts à l'emploi pour le formulaire (inputs, boutons, labels, messages d'erreur) avec une excellente accessibilité.

### Tailwind CSS
Framework CSS utility-first pour le styling rapide et cohérent de l'interface. Tailwind permet de styliser les composants directement dans le JSX avec des classes utilitaires.

### Vite
Bundler et serveur de développement ultra-rapide pour les applications modernes. Vite offre un Hot Module Replacement (HMR) instantané et des temps de build optimisés.

### Cypress
Framework de tests end-to-end moderne qui permet de tester l'application comme un véritable utilisateur. Cypress simule les interactions utilisateur (clics, saisie de texte, navigation) et vérifie que l'application se comporte correctement.

### Zod (optionnel)
Bibliothèque de validation de schémas TypeScript-first. Zod permet de définir des règles de validation côté client et de générer automatiquement des messages d'erreur personnalisés.

## 📁 Structure du projet

```
project-root/
├── cypress/
│   ├── e2e/
│   │   └── signup-form.cy.js       # Tests E2E du formulaire
│   ├── fixtures/
│   │   └── user-data.json          # Données de test
│   ├── support/
│   │   ├── commands.js             # Commandes personnalisées
│   │   └── e2e.js                  # Configuration globale
│   └── videos/                     # Enregistrements des tests
├── src/
│   ├── components/
│   │   ├── ui/                     # Composants Shadcn UI
│   │   └── SignupForm.jsx          # Composant formulaire principal
│   ├── lib/
│   │   └── utils.js                # Fonctions utilitaires
│   ├── schemas/
│   │   └── signupSchema.js         # Schéma de validation Zod
│   ├── App.jsx                     # Composant racine
│   └── main.jsx                    # Point d'entrée
├── public/                         # Assets statiques
├── cypress.config.js               # Configuration Cypress
├── tailwind.config.js              # Configuration Tailwind
├── vite.config.js                  # Configuration Vite
├── package.json
└── README.md
```

### Dossiers et fichiers clés

- **`cypress/e2e/`** : Contient tous les tests end-to-end organisés par fonctionnalité
- **`cypress/fixtures/`** : Stocke les données de test réutilisables (utilisateurs fictifs, données valides/invalides)
- **`cypress/support/`** : Commandes personnalisées et configuration partagée entre tous les tests
- **`src/components/ui/`** : Composants Shadcn UI (Button, Input, Label, Card, etc.)
- **`src/schemas/`** : Schémas de validation Zod pour le formulaire
- **`cypress.config.js`** : Configuration de Cypress (URL de base, timeouts, dossiers de screenshots)

## 🔧 Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn ou pnpm
- Un navigateur moderne (Chrome, Firefox, Edge)

## 📦 Installation

1. Clonez le repository :
```bash
git clone <url-du-repo>
cd <nom-du-projet>
```

2. Installez les dépendances :
```bash
npm install
```

Cette commande installera toutes les dépendances nécessaires, incluant :
- React et React DOM
- Vite pour le développement
- Shadcn UI et ses dépendances (Radix UI)
- Tailwind CSS et ses plugins
- Cypress pour les tests E2E
- Zod pour la validation
- Et toutes les autres dépendances du projet

## 🏃 Lancement de l'application

### Mode développement

Pour démarrer le serveur de développement avec rechargement à chaud :

```bash
npm run dev
```

L'application sera accessible à l'adresse `http://localhost:5173` (ou un autre port si 5173 est occupé).

### Build de production

Pour créer une version optimisée de l'application :

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

### Prévisualisation du build

Pour prévisualiser le build de production localement :

```bash
npm run preview
```

## 🧪 Tests avec Cypress

### Ouvrir l'interface Cypress

Pour lancer Cypress en mode interactif (recommandé pour le développement) :

```bash
npm run cypress:open
```

Cette commande ouvre l'interface graphique de Cypress qui permet de :
- Choisir entre E2E Testing et Component Testing
- Sélectionner un navigateur
- Voir la liste de tous les tests disponibles
- Exécuter les tests individuellement avec un retour visuel en temps réel
- Déboguer les tests avec les outils de développement du navigateur

### Exécuter les tests en mode headless

Pour exécuter tous les tests en ligne de commande (idéal pour CI/CD) :

```bash
npm run cypress:run
```

Cette commande exécute tous les tests en arrière-plan et génère :
- Des rapports de résultats dans la console
- Des screenshots en cas d'échec
- Des vidéos de l'exécution des tests (dans `cypress/videos/`)

### Exécuter un test spécifique

Pour exécuter un seul fichier de test :

```bash
npx cypress run --spec "cypress/e2e/signup-form.cy.js"
```

### Bonnes pratiques d'exécution

- Utilisez `cypress:open` pendant le développement pour un feedback immédiat
- Utilisez `cypress:run` dans votre pipeline CI/CD
- Assurez-vous que l'application est en cours d'exécution avant de lancer les tests
- Consultez les vidéos et screenshots en cas d'échec pour comprendre le problème

## 📝 Fonctionnement du formulaire

### Champs du formulaire

Le formulaire d'inscription comprend généralement les champs suivants :

- **Nom complet** : Champ texte obligatoire avec validation de longueur minimale
- **Email** : Champ email avec validation de format d'adresse email valide
- **Mot de passe** : Champ password avec exigences de sécurité (longueur minimale, caractères spéciaux, majuscules, chiffres)
- **Confirmation du mot de passe** : Doit correspondre exactement au mot de passe
- **Conditions d'utilisation** : Case à cocher obligatoire

### Validation côté client

La validation se fait en temps réel grâce à Zod et React Hook Form :

1. **Validation au blur** : Lorsque l'utilisateur quitte un champ, les règles de validation sont appliquées
2. **Validation en temps réel** : Certains champs peuvent être validés pendant la saisie (comme la correspondance des mots de passe)
3. **Validation à la soumission** : Tous les champs sont validés avant d'autoriser la soumission du formulaire

### Messages d'erreur

Les messages d'erreur sont :
- **Descriptifs** : Ils expliquent clairement ce qui ne va pas
- **Contextuels** : Ils apparaissent directement sous le champ concerné
- **Accessibles** : Ils sont annoncés aux lecteurs d'écran
- **Stylisés** : Ils utilisent les composants Shadcn UI pour une apparence cohérente

Exemples de messages d'erreur :
- "L'email doit être une adresse valide"
- "Le mot de passe doit contenir au moins 8 caractères"
- "Les mots de passe ne correspondent pas"
- "Veuillez accepter les conditions d'utilisation"

### Expérience utilisateur

Le formulaire offre une expérience utilisateur optimale :
- **Feedback visuel immédiat** : Les champs invalides sont marqués en rouge
- **États de chargement** : Un spinner apparaît pendant la soumission
- **Messages de succès** : Confirmation après une inscription réussie
- **Accessibilité** : Navigation au clavier, labels appropriés, aria-labels

## 🔍 Architecture des tests E2E

### Organisation des tests

Les tests Cypress sont organisés selon le pattern **AAA (Arrange-Act-Assert)** :

1. **Arrange (Préparation)** : Configuration de l'état initial (navigation, fixtures)
2. **Act (Action)** : Simulation des interactions utilisateur (remplir le formulaire, cliquer)
3. **Assert (Vérification)** : Validation des résultats attendus (messages, redirections)

### Scénarios de test typiques

Les tests E2E couvrent généralement :

#### Tests positifs (happy path)
- Soumission réussie d'un formulaire avec des données valides
- Vérification de la navigation après inscription
- Confirmation de l'affichage du message de succès

#### Tests de validation
- Soumission d'un formulaire vide
- Email au format invalide
- Mot de passe trop court ou faible
- Mots de passe qui ne correspondent pas
- Cases à cocher non cochées

#### Tests d'interaction utilisateur
- Navigation entre les champs au clavier (Tab)
- Affichage/masquage du mot de passe
- Copier-coller dans les champs
- Suppression et modification de données

#### Tests de robustesse
- Gestion des erreurs réseau (simulation d'échec API)
- Timeout de requête
- Validation des données avant envoi

### Commandes personnalisées

Cypress permet de créer des commandes personnalisées réutilisables dans `cypress/support/commands.js` :

- **`cy.fillSignupForm(userData)`** : Remplit automatiquement tous les champs du formulaire
- **`cy.submitForm()`** : Soumet le formulaire et attend la réponse
- **`cy.checkValidationError(field, message)`** : Vérifie qu'un message d'erreur spécifique apparaît

Ces commandes rendent les tests plus lisibles et maintenables.

### Fixtures de données

Les fixtures dans `cypress/fixtures/` contiennent des jeux de données de test :

- **Données valides** : Utilisateurs complets avec toutes les informations correctes
- **Données invalides** : Emails malformés, mots de passe faibles, etc.
- **Cas limites** : Valeurs minimales/maximales, caractères spéciaux

### Sélecteurs de tests

Pour des tests robustes, le projet utilise :
- **Attributs `data-testid`** : Sélecteurs spécifiques aux tests, indépendants du style
- **Rôles ARIA** : Pour tester l'accessibilité en même temps
- **Labels** : Pour simuler l'interaction utilisateur réelle

Exemple : `cy.get('[data-testid="signup-email"]')` plutôt que `cy.get('.input-email')`

### Assertions Cypress

Les tests utilisent diverses assertions pour vérifier le comportement :

- **Visibilité** : `.should('be.visible')`, `.should('not.exist')`
- **Contenu** : `.should('contain', 'texte')`, `.should('have.value', 'valeur')`
- **États** : `.should('be.disabled')`, `.should('be.checked')`
- **Classes CSS** : `.should('have.class', 'error')`
- **Attributs** : `.should('have.attr', 'aria-invalid', 'true')`

## ✅ Bonnes pratiques

### Développement

1. **Composants réutilisables** : Créez des composants petits et réutilisables plutôt que des composants monolithiques
2. **Validation centralisée** : Définissez tous les schémas de validation dans un dossier dédié
3. **Gestion d'état** : Utilisez des hooks personnalisés pour la logique métier complexe
4. **Accessibilité** : Ajoutez toujours des labels, aria-labels et gérez la navigation au clavier
5. **Messages d'erreur explicites** : Guidez l'utilisateur pour corriger ses erreurs
6. **Performance** : Utilisez `React.memo()` et `useMemo()` pour optimiser les rendus
7. **TypeScript** : Considérez l'ajout de TypeScript pour une meilleure sécurité de type

### Tests E2E avec Cypress

1. **Isolement des tests** : Chaque test doit être indépendant et pouvoir s'exécuter seul
2. **Données de test** : Utilisez des fixtures plutôt que des données hardcodées
3. **Sélecteurs robustes** : Privilégiez `data-testid` aux sélecteurs CSS ou de classe
4. **Attente intelligente** : Utilisez les commandes Cypress qui attendent automatiquement plutôt que `cy.wait()`
5. **Nettoyage** : Réinitialisez l'état entre chaque test avec `beforeEach`
6. **Tests descriptifs** : Nommez vos tests de manière claire et descriptive
7. **Organisation** : Groupez les tests liés avec `describe()` et `context()`
8. **Commandes personnalisées** : Créez des commandes réutilisables pour les actions répétitives
9. **Screenshots et vidéos** : Activez-les pour faciliter le débogage en cas d'échec
10. **Tests de régression visuelle** : Ajoutez des captures d'écran pour détecter les changements inattendus
11. **Mocks et stubs** : Interceptez les appels API avec `cy.intercept()` pour des tests prévisibles
12. **Temps d'exécution** : Optimisez vos tests pour qu'ils s'exécutent rapidement
13. **CI/CD** : Intégrez Cypress dans votre pipeline pour des tests automatiques à chaque commit

### Débogage des tests

- Utilisez `.debug()` pour mettre en pause l'exécution
- Consultez les vidéos enregistrées dans `cypress/videos/`
- Examinez les screenshots dans `cypress/screenshots/`
- Utilisez les outils de développement du navigateur dans l'interface Cypress
- Activez les logs détaillés avec `cy.log()`

