// src/App.tsx
import Toolbar from './components/Toolbar';
import CanvasArea from './components/CanvasArea';
import Inspector from './components/Inspector';

function App() {
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#18191d] text-white font-sans">
      
      {/* HEADER */}
      <header className="h-14 border-b border-[#2c2d33] bg-[#0f1014] flex items-center px-4 justify-between z-10">
        <div className="flex items-center gap-4">
            <span className="font-bold text-lg tracking-tight text-orange-400">App <span className="text-gray-100 font-normal">Storys</span></span>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-1.5 text-sm text-gray-300 hover:text-white">Cancel</button>
          <button className="bg-[#00d0e6] text-black font-semibold px-4 py-1.5 rounded text-sm hover:bg-[#00b8cc]">Save</button>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 flex overflow-hidden">
        <Toolbar />

        {/* CENTER: Just the CanvasArea (It handles the scrolling view now) */}
        <div className="flex-1 relative bg-[#18191d] overflow-hidden">
           <CanvasArea />
        </div>

        <Inspector />
      </div>
    </div>
  );
}

export default App;