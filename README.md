# Exercice guidé – Modifier une tâche dans React

## Description du projet

Ce projet a été réalisé dans le cadre du cours Services Web.

Il consiste à développer une application de gestion de tâches
(Todo List) avec React et Vite, permettant à l'utilisateur
d'ajouter, de modifier et de supprimer des tâches.

## Objectifs pédagogiques

- Comprendre le fonctionnement des composants React.
- Utiliser le hook useState.
- Transmettre des données entre les composants avec les props.
- Gérer les événements et les formulaires.
- Modifier dynamiquement une liste de tâches.
- Utiliser le rendu conditionnel.
- Valider les données saisies par l'utilisateur.

## Fonctionnalités

- Ajouter une nouvelle tâche.
- Afficher la liste des tâches.
- Modifier une tâche existante.
- Enregistrer les modifications.
- Annuler une modification.
- Supprimer une tâche.
- Empêcher l'enregistrement d'une tâche vide.
- Afficher un message d'erreur en cas de saisie invalide.

## Technologies utilisées

- React
- Vite
- JavaScript
- JSX
- HTML5
- CSS3
- Git
- GitHub

## Structure du projet

```text
src/
├── assets/
├── components/
│   ├── EditTodo.jsx
│   ├── TodoItem.jsx
│   └── TodoList.jsx
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

## Description des composants

| Composant | Description |
|---|---|
| App.jsx | Gestion de l'état et des fonctionnalités principales. |
| TodoList.jsx | Affichage de la liste des tâches. |
| TodoItem.jsx | Affichage d'une tâche et de ses boutons d'action. |
| EditTodo.jsx | Formulaire de modification et validation d'une tâche. |
| App.css | Styles de l'application. |
| index.css | Styles généraux du projet. |
| main.jsx | Point d'entrée de l'application React. |

## Installation et démarrage

Installer les dépendances :

```bash
npm install
```

Démarrer le serveur de développement :

```bash
npm run dev
```

Ouvrir l'application dans le navigateur à l'adresse :

```text
http://localhost:5173/
```

## Auteur

**Jeremy-James Noivo**

- Cours : Services Web
- Travail : Exercice guidé – Modifier une tâche dans React