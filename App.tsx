import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PDFUpload } from './components/PDFUpload';
import { ChatInterface } from './components/ChatInterface';
import { DocumentLibrary } from './components/DocumentLibrary';
import { StudyAnalytics } from './components/StudyAnalytics';
import { Settings } from './components/Settings';

type ActiveView = 'dashboard' | 'upload' | 'chat' | 'library' | 'analytics' | 'settings';

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'upload':
        return <PDFUpload />;
      case 'chat':
        return <ChatInterface />;
      case 'library':
        return <DocumentLibrary />;
      case 'analytics':
        return <StudyAnalytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <Sidebar 
          activeView={activeView}
          onViewChange={setActiveView}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="flex-1 lg:ml-64 transition-all duration-300">
          <div className="p-4 lg:p-8">
            {renderActiveView()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;