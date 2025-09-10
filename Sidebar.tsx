import React from 'react';
import { 
  Home, 
  Upload, 
  MessageCircle, 
  FolderOpen, 
  BarChart3, 
  Settings,
  X
} from 'lucide-react';

type ActiveView = 'dashboard' | 'upload' | 'chat' | 'library' | 'analytics' | 'settings';

interface SidebarProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  { id: 'dashboard' as ActiveView, label: 'Dashboard', icon: Home },
  { id: 'upload' as ActiveView, label: 'Upload PDFs', icon: Upload },
  { id: 'chat' as ActiveView, label: 'Ask Questions', icon: MessageCircle },
  { id: 'library' as ActiveView, label: 'Document Library', icon: FolderOpen },
  { id: 'analytics' as ActiveView, label: 'Study Analytics', icon: BarChart3 },
  { id: 'settings' as ActiveView, label: 'Settings', icon: Settings },
];

export function Sidebar({ activeView, onViewChange, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white/90 backdrop-blur-md 
        border-r border-gray-200 transform transition-transform duration-300 z-50
        lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Mobile close button */}
          <div className="flex justify-end p-4 lg:hidden">
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <nav className="flex-1 px-4 pb-4">
            <ul className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onViewChange(item.id);
                        onClose();
                      }}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left
                        transition-all duration-200 group
                        ${isActive 
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
                          : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                        }
                      `}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-gray-700'}`} />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Architecture Info */}
          <div className="p-4 border-t border-gray-200">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-2">System Status</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">AI Engine</span>
                  <span className="text-green-600 font-medium">Online</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">PDF Processor</span>
                  <span className="text-green-600 font-medium">Ready</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Documents</span>
                  <span className="text-blue-600 font-medium">12 Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}