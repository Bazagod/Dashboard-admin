# Parcours React (sans backend) — ce projet

Ce dashboard simule un backend avec **localStorage** + délais réseau. Tu peux t’entraîner aux patterns pro avant d’avoir une vraie API.

## Où est React Router ? (pas dans `context/`)

Le routeur est dans :

- `src/App.tsx` — `BrowserRouter`, `Routes`, `Route`
- `src/routes/paths.ts` — constantes des URLs
- `src/routes/ProtectedRoute.tsx` — redirection si non connecté
- `src/components/Sidebar.tsx` — `NavLink` (liens qui changent l’URL)
- `src/layouts/DashboardLayout.tsx` — `Outlet` (zone des pages)
- `src/pages/*.tsx` — une page par route

**Comment vérifier que ça marche :** clique un onglet du menu et regarde la **barre d’adresse** du navigateur : elle doit afficher par ex. `http://localhost:5173/users` ou `/reports`. Un badge avec le chemin apparaît aussi dans la navbar (écran ≥ `sm`).

**Relance le serveur** après des changements : `npm run dev` (arrête l’ancien avec Ctrl+C si besoin).

## Déjà branché dans le code

| Sujet | Où regarder |
|--------|-------------|
| **React Router** | fichiers ci-dessus · URLs `/login`, `/dashboard`, `/users?q=…` |
| **Routes protégées** | `src/routes/ProtectedRoute.tsx` |
| **TanStack Query** | `src/hooks/useUsers.ts`, `src/lib/queryClient.ts` |
| **API mock** | `src/api/mockUsersApi.ts` (GET/POST/DELETE simulés) |
| **Loading / erreur / retry** | `src/components/QueryState.tsx` |
| **React Hook Form + Zod** | `src/schemas/`, `LoginPage`, `UserFormModal` |
| **Lazy loading** | `React.lazy` dans `App.tsx` |
| **Recherche dans l’URL** | `?q=` sur `/users` (`DashboardLayout`) |

## À tester à la main

1. **Utilisateurs** → Ajouter un compte → recharger la page (données dans `localStorage`).
2. Supprimer un utilisateur → la liste se met à jour (invalidation de cache Query).
3. **Réinitialiser la démo** → repart sur les 48 utilisateurs générés.
4. Ouvrir `/users` sans être connecté → redirection `/login`.
5. DevTools → Network : pas de vraie API, mais tu vois le délai ~450 ms au chargement.

## Quand tu auras un backend

Remplace uniquement `src/api/mockUsersApi.ts` par des appels `fetch` vers ton API ; garde les mêmes hooks Query et les mêmes clés `queryKeys`.

## Suite possible (toujours sans backend)

- Tests : Vitest + React Testing Library sur `QueryState`, `loginSchema`.
- `useDeferredValue` pour la recherche utilisateurs.
- Pagination côté “API” mock (page/limit).
