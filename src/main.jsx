import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { routeProject } from './App';
import './styles.css';

const root = document.getElementById('root');
const year = root.dataset.year ?? new Date().getFullYear();
const app = <App project={routeProject(window.location.pathname)} year={year} />;

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
