import { RouteObject } from 'react-router';
import 'react';
import HomePage from './pages/index';
import ProjectsPage from './pages/projects/index';
import ProjectDetailPage from './pages/projects/[slug]';
import AboutPage from './pages/about';
import SkillsPage from './pages/skills';
import ResumePage from './pages/resume';
import ContactPage from './pages/contact';
import ProdNotFoundPage from './pages/_404';

const NotFoundPage = /* Airo standalone 404 */ ProdNotFoundPage;


export const routes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '/projects', element: <ProjectsPage /> },
  { path: '/projects/:slug', element: <ProjectDetailPage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/skills', element: <SkillsPage /> },
  { path: '/resume', element: <ResumePage /> },
  { path: '/contact', element: <ContactPage /> },
  { id: 'airo-not-found', path: '*', element: <NotFoundPage /> },
];

export type Path = '/' | '/projects' | '/about' | '/skills' | '/resume' | '/contact';
export type Params = Record<string, string | undefined>;
