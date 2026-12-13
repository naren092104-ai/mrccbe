import { Navbar } from './Navbar';
import type { RoutePath } from '../hooks/useRouter';

interface HeaderProps {
  currentPath: string;
  activeHash: string;
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function Header({ currentPath, activeHash, onNavigate }: HeaderProps) {
  return (
    <Navbar
      currentPath={currentPath}
      activeHash={activeHash}
      onNavigate={onNavigate}
    />
  );
}
