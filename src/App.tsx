import { Header } from './components/Header';
import { LeftSidebar } from './components/LeftSidebar';
import { RightSidebar } from './components/RightSidebar';
import { Editor } from './components/Editor';
import { Footer } from './components/Footer';

import { NotificationProvider } from './components/NotificationProvider';

function App() {
  return (
    <NotificationProvider>
      <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden selection:bg-accent/20">
        <Header />
        
        <div className="flex-1 flex overflow-hidden">
          <LeftSidebar />
          
          <main className="flex-1 flex flex-col min-w-0 bg-white dark:bg-slate-900 shadow-inner">
            <Editor />
          </main>

          <RightSidebar />
        </div>

        <Footer />
      </div>
    </NotificationProvider>
  );
}

export default App;
