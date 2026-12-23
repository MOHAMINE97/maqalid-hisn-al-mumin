# مقاليد السماوات والأرض مع حصن المؤمن

Application Angular responsive en arabe (RTL), avec un sommaire permettant d'ouvrir directement chaque rubrique.

## Démarrage

```bash
npm install
npm start
```

L'application est disponible sur `http://localhost:4200/`.

## Vérifications

```bash
npm test
npm run e2e
npm run build
```

Les tests E2E utilisent Playwright et les navigateurs Chromium, Firefox et WebKit.

## État actuel

La page d'accueil, le sommaire et la navigation directe vers les rubriques sont en place. Les pages de rubrique sont des espaces provisoires : leur contenu sera ajouté à partir des textes fournis pour le projet.

Le logo choisi est utilisé dans l'en-tête, comme favicon et dans le manifeste web/mobile. Les icônes des applications natives Android et iOS seront générées lors de l'intégration de Capacitor.
