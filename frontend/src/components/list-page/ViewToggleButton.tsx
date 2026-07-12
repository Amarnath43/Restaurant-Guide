import { List as ListIcon, Map as MapIcon } from 'lucide-react';

interface ViewToggleButtonProps {
  view: 'list' | 'map';
  onViewChange: (value: 'list' | 'map') => void;
}

export function ViewToggleButton({ view, onViewChange }: ViewToggleButtonProps) {
  return (
    <button
      onClick={() => onViewChange(view === 'list' ? 'map' : 'list')}
      className="fixed bottom-5 right-5 z-20 flex items-center gap-1.5 rounded-full bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-transform active:scale-95 sm:hidden"
    >
      {view === 'list' ? <MapIcon size={16} /> : <ListIcon size={16} />}
      {view === 'list' ? 'Map' : 'List'}
    </button>
  );
}