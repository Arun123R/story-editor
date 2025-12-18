import { Type, Image as ImageIcon, Square, MousePointer2 } from 'lucide-react';
import { useStore } from '../store';

const Toolbar = () => {
  const { addElement } = useStore();

  const btnClass = "flex flex-col items-center gap-1 p-3 text-gray-400 hover:text-white hover:bg-[#2c2d33] transition-colors rounded-lg cursor-pointer";

  return (
    <div className="w-18 bg-[#0f1014] border-r border-[#2c2d33] flex flex-col items-center py-4 gap-2">
      {/* Brand Icon placeholder */}
      <div className="mb-4 text-purple-500 font-bold text-xl">A</div>

      <div className={btnClass}>
        <MousePointer2 size={20} />
        <span className="text-[10px]">Templates</span>
      </div>

      <div 
        className={btnClass}
        onClick={() => addElement({ 
          id: Date.now().toString(), 
          type: 'text', 
          x: 50, 
          y: 200, 
          content: 'Add a Title', 
          fontSize: 26, 
          fill: '#000000',
          fontFamily: 'Inter',
          fontWeight: 'bold'
        })}
      >
        <Type size={20} />
        <span className="text-[10px]">Text</span>
      </div>

      <div className={btnClass}>
        <ImageIcon size={20} />
        <span className="text-[10px]">Media</span>
      </div>

      <div 
        className={btnClass}
        onClick={() => addElement({ 
          id: Date.now().toString(), 
          type: 'shape', 
          x: 100, 
          y: 300, 
          width: 100, 
          height: 100, 
          fill: '#5b21b6' 
        })}
      >
        <Square size={20} />
        <span className="text-[10px]">Shape</span>
      </div>
    </div>
  );
};

export default Toolbar;