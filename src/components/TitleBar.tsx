import { getCurrentWindow } from '@tauri-apps/api/window';
import { Minimize2, X, Settings, GripHorizontal } from 'lucide-react';

const appWindow = getCurrentWindow();

interface TitleBarProps {
  onDragStart: () => void;
  onDragEnd: () => void;
  isDragging: boolean;
  onSettingsClick: () => void;
}

export default function TitleBar({ onDragStart, onDragEnd, isDragging, onSettingsClick }: TitleBarProps) {
  const handleClose = async () => {
    await appWindow.close();
  };

  const handleMinimize = async () => {
    await appWindow.minimize();
  };

  return (
    <div
      className="h-12 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4 select-none"
      data-tauri-drag-region
      onMouseDown={onDragStart}
      onMouseUp={onDragEnd}
    >
      <div className="flex items-center space-x-2">
        <GripHorizontal className={`w-5 h-5 text-gray-400 ${isDragging ? 'text-blue-400' : ''}`} />
        <span className="text-sm font-semibold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          AgenteAI
        </span>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={onSettingsClick}
          className="p-1.5 hover:bg-gray-700 rounded-md transition-colors"
          title="Configurações"
        >
          <Settings className="w-4 h-4 text-gray-400" />
        </button>
        <button
          onClick={handleMinimize}
          className="p-1.5 hover:bg-gray-700 rounded-md transition-colors"
          title="Minimizar"
        >
          <Minimize2 className="w-4 h-4 text-gray-400" />
        </button>
        <button
          onClick={handleClose}
          className="p-1.5 hover:bg-red-600 rounded-md transition-colors"
          title="Fechar"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    </div>
  );
}


