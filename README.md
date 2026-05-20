# Admin Dashboard (React)

Tableau de bord administrateur : sidebar responsive, barre de navigation, statistiques, graphiques (Chart.js), tableau utilisateurs avec recherche et pagination, mode sombre, export PDF et notifications (Sonner).

## Prérequis

- Node.js 20+

## Installation

```bash
cd admin-dashboard
npm install
```

## Développement

```bash
npm run dev
```

Ouvrir l’URL affichée par Vite (souvent `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Stack

- **React** + **TypeScript** + **Vite**
- **Tailwind CSS** v4 (`@tailwindcss/vite`)
- **Chart.js** + **react-chartjs-2**
- **PrimeIcons** (icônes style PrimeReact / `pi pi-*`)
- **jsPDF** + **jspdf-autotable** pour l’export PDF
- **Sonner** pour les notifications

## Fonctionnalités

- Recherche globale dans la navbar (filtre nom, e-mail, rôle, ID)
- Pagination du tableau (5 / 10 / 25 lignes)
- Export PDF de la liste filtrée
- Basculer le thème clair / sombre (persisté dans `localStorage`)
- Toasts sur export PDF, cloche de notification, boutons de démo en bas de page
