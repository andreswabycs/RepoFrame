import {Bookmark, Compass, LayoutGrid, SlidersHorizontal} from 'lucide-react';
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
  const items: {id: MobileNavView; label: string; icon: typeof LayoutGrid}[] = [
    {id: 'library', label: 'Library', icon: LayoutGrid},
    {id: 'explore', label: 'Explore', icon: Compass},
    {id: 'remixer', label: 'Remixer', icon: SlidersHorizontal},
    {id: 'saved', label: `Saved (${favoritesCount})`, icon: Bookmark},
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#0A0A0C]/95 backdrop-blur-md border-t border-[#24242C] grid grid-cols-4"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = activeView === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors cursor-pointer ${
              active ? 'text-[#F59E0B]' : 'text-[#A1A1AA]'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
