import { useEffect, useState } from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { invoke } from '@tauri-apps/api/core';
import { register, unregisterAll } from '@tauri-apps/plugin-global-shortcut';
import { useStore } from './store/useStore';
import ChatWindow from './components/ChatWindow';
import TitleBar from './components/TitleBar';
import Settings from './components/Settings';

const appWindow = getCurrentWindow();

function App() {
  const { settings, showSettings, setShowSettings, isMinimized, setIsMinimized } = useStore();
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    // Register global shortcut
    const registerShortcut = async () => {
      try {
        await unregisterAll();
        await register(settings.shortcut, async () => {
          const isVisible = await appWindow.isVisible();
          if (isVisible) {
            await appWindow.hide();
          } else {
            await appWindow.show();
            await appWindow.setFocus();
          }
        });
      } catch (error) {
        console.error('Failed to register shortcut:', error);
      }
    };

    registerShortcut();

    return () => {
      unregisterAll();
    };
  }, [settings.shortcut]);

  useEffect(() => {
    // Set window opacity
    invoke('set_window_opacity', { opacity: settings.opacity });
  }, [settings.opacity]);

  const handleDragStart = () => {
    setIsDragging(true);
    appWindow.startDragging();
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  if (isMinimized) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        <button
          onClick={() => setIsMinimized(false)}
          className="px-4 py-2 bg-white text-gray-800 rounded-lg hover:bg-gray-100 transition-colors"
        >
          Expandir
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white flex flex-col overflow-hidden rounded-xl border border-gray-700 shadow-2xl">
      <TitleBar
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        isDragging={isDragging}
        onSettingsClick={() => setShowSettings(!showSettings)}
      />
      
      {showSettings ? (
        <Settings onClose={() => setShowSettings(false)} />
      ) : (
        <ChatWindow />
      )}
    </div>
  );
}

export default App;


