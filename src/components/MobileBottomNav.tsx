import {CreditCard, LayoutGrid, Plug, Wand2} from 'lucide-react';
import {MobileNavView} from '../types/repo';

interface MobileBottomNavProps {
  activeView: MobileNavView;
  onSelect: (view: MobileNavView) => void;
}

export function MobileBottomNav({activeView, onSelect}: MobileBottomNavProps) {
  const items: {id: MobileNavView; label: string; icon: typeof LayoutGrid}[] = [
    {id: 'library', label: 'Library', icon: LayoutGrid},
    {id: 'builder', label: 'AI Builder', icon: Wand2},
    {id: 'mcp', label: 'MCP', icon: Plug},
    {id: 'pricing', label: 'Pricing', icon: CreditCard},
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 dark:bg-[#0A0A0C]/95 backdrop-blur-md border-t border-zinc-200 dark:border-[#24242C] grid grid-cols-4"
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
              active
                ? 'text-[#C26D44] dark:text-[#F59E0B]'
                : 'text-zinc-500 dark:text-[#A1A1AA]'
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
