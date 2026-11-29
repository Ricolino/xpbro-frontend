# XPBRO Frontend

XPBRO is a React and TypeScript single-page application for a gaming hub.
It communicates with an ASP.NET Core API and includes authentication,
user administration, profile information, and a partial BoardGameGeek
integration.

## Technology

- React 19
- TypeScript
- Vite
- React Router
- TanStack Query
- Axios
- Tailwind CSS
- lucide-react
- react-hot-toast

## Development

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Create a production build:

```powershell
npm run build
```

Run the linter:

```powershell
npm run lint
```

## Environment

Configure `VITE_API_URL` with the base URL of the ASP.NET Core backend.
The application throws at startup if this value is missing.

## Application Areas

- Public home, login, and registration pages
- Google OAuth callback
- Protected dashboard and profile pages
- Admin-only user administration
- BoardGameGeek username and connection management

The dashboard and profile currently contain preview and placeholder content
for collections, sessions, activity, achievements, Steam, Board Game Arena,
and related future features.

## Documentation

Repository implementation context is maintained in
`docs/ai-context/`:

- `MASTER_CONTEXT.md`
- `FRONTEND_ARCHITECTURE.md`
- `CURRENT_IMPLEMENTATION.md`
- `ROADMAP.md`