## Universal Resume Builder — Frontend

This Vite + React single page app lets candidates create AI-friendly resumes, version their changes, and download a beautifully formatted PDF. The UI now relies on handcrafted CSS (`src/styles.css`) so it renders consistently without Tailwind or external frameworks.

### Key Features
- Guided resume form with live preview, voice input helpers, and instant PDF generation
- Dashboard to search and manage every saved resume
- Detailed profile page with QR download links
- Full version history with mentor comments
- Responsive navigation bar and modern color palette powered only by custom CSS

### Getting Started
```bash
cd frontend
npm install
npm run dev   # starts Vite dev server on http://localhost:5173
```

Build for production:
```bash
npm run build
npm run preview
```

### Environment
Set the backend base URL via Vite env variables (defaults to `http://localhost:5000`):
```
# frontend/.env
VITE_API_URL=http://localhost:5000
VITE_APP_URL=http://localhost:5173
```

Restart `npm run dev` after changing env values.

### Styling
- Global styles live in `src/styles.css` and are imported once in `src/main.jsx`.
- Shared utility classes (`btn`, `card`, `preview-item`, etc.) keep components consistent without Tailwind.
- Update the color palette or spacing scale by editing the `:root` variables at the top of `styles.css`.

### Linting
```bash
npm run lint
```

### Backend
This frontend expects the Express backend (see `../backend`) to be running on the URL defined by `VITE_API_URL`.
