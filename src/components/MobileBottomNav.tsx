import {Bookmark, Compass, Terminal} from 'lucide-react';
import {MobileNavView} from '../types/repo';

interface MobileBottomNavProps {
  activeView: MobileNavView;
  favoritesCount: number;
  onSelect: (view: MobileNavView) => void;
}

export function MobileBottomNav({
  activeView,
  favoritesCount,
  onSelect,
}: MobileBottomNavProps) {
  const items: {id: MobileNavView; label: string; Icon: typeof Compass}[] = [
    {id: 'explore', label: 'Explore', Icon: Compass},
    {id: 'favorites', label: `Favorites (${favoritesCount})`, Icon: Bookmark},
    {id: 'prompt', label: 'Prompt Builder', Icon: Terminal},
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 inset-x-0 z-40 h-14 md:hidden bg-[#08080A]/92 backdrop-blur-xl border-t border-white/10 grid grid-cols-3"
    >
      {items.map(({id, label, Icon}) => {
        const active = activeView === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              active ? 'text-[#F59E0B]' : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="truncate">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
