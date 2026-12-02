import { Home, User, Code2, Briefcase, Activity, Award, FolderGit2, BookOpen } from 'lucide-react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Performance from '../components/Performance';
import Certificates from '../components/Certificates';
import Projects from '../components/Projects';
import Notes from '../components/Notes';

// This is the single source for routes, navigation, page order and infinity scroll.
export const siteSections = [
  { id: 'home', label: 'Home', path: '/', icon: Home, Component: Hero },
  { id: 'about', label: 'About', path: '/about', icon: User, Component: About },
  { id: 'skills', label: 'Skills', path: '/skills', icon: Code2, Component: Skills },
  { id: 'experience', label: 'Experience', path: '/experience', icon: Briefcase, Component: Experience },
  { id: 'performance', label: 'Performance', path: '/performance', icon: Activity, Component: Performance },
  { id: 'certificates', label: 'Certificates', path: '/certificates', icon: Award, Component: Certificates },
  { id: 'projects', label: 'Projects', path: '/projects', icon: FolderGit2, Component: Projects },
  { id: 'notes', label: 'Notes', path: '/notes', icon: BookOpen, Component: Notes },
];

export const navGroups = [
  { id: 'home', label: 'Home', path: '/', icon: Home },
  { id: 'about', label: 'About', path: '/about', icon: User },
  {
    id: 'work',
    label: 'Work',
    path: '/projects',
    icon: FolderGit2,
    children: [
      { id: 'projects', label: 'Projects', path: '/projects', icon: FolderGit2 },
      { id: 'skills', label: 'Skills', path: '/skills', icon: Code2 },
      { id: 'performance', label: 'Performance', path: '/performance', icon: Activity },
      { id: 'notes', label: 'Notes', path: '/notes', icon: BookOpen },
    ],
  },
  {
    id: 'background',
    label: 'Background',
    path: '/experience',
    icon: Briefcase,
    children: [
      { id: 'experience', label: 'Experience', path: '/experience', icon: Briefcase },
      { id: 'certificates', label: 'Achievements', path: '/certificates', icon: Award },
    ],
  },
];
