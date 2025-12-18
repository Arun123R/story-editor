import { useStore } from '../store';
import { AlignLeft, Bold, Italic, Trash2 } from 'lucide-react';

const Inspector = () => {
  const { slides, activeSlideIndex, selectedElementId, updateElement } = useStore();
  const slide = slides[activeSlideIndex];
  const selectedElement = slide.elements.find((el) => el.id === selectedElementId);

  if (!selectedElement) {
    return (
      <div className="w-80 bg-[#0f1014] border-l border-[#2c2d33] p-4 text-gray-400 text-sm">
        Select an element to edit properties.
      </div>
    );
  }

  // Helper for input styling to match screenshot
  const inputClass = "w-full bg-[#1e1f24] border border-[#2c2d33] rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:border-purple-500";
  const labelClass = "text-[#9ca3af] text-xs mb-1 block";

  return (
    <div className="w-80 bg-[#0f1014] border-l border-[#2c2d33] flex flex-col text-white">
      
      {/* Tabs */}
      <div className="flex border-b border-[#2c2d33]">
        <button className="flex-1 py-3 text-sm font-medium border-b-2 border-blue-500 text-white">General</button>
        <button className="flex-1 py-3 text-sm font-medium text-gray-500 hover:text-gray-300">Animation</button>
      </div>

      <div className="p-4 flex flex-col gap-6 overflow-y-auto">
        
        {/* Content Section */}
        {selectedElement.type === 'text' && (
          <div>
            <h3 className="text-sm font-bold mb-3 text-white">Content</h3>
            <div className="bg-[#1e1f24] border border-[#2c2d33] rounded p-2">
              <label className={labelClass}>Text</label>
              <textarea 
                rows={3}
                value={selectedElement.content} 
                onChange={(e) => updateElement(selectedElement.id, { content: e.target.value })}
                className="w-full bg-transparent text-white text-sm focus:outline-none resize-none"
              />
            </div>
          </div>
        )}

        {/* Style Section */}
        <div>
          <h3 className="text-sm font-bold mb-3 text-white">Style</h3>
          
          {/* Position Grid (X and Y) */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
                <label className={labelClass}>Position X</label>
                <input 
                    type="number" 
                    className={inputClass}
                    value={Math.round(selectedElement.x)} 
                    onChange={(e) => updateElement(selectedElement.id, { x: Number(e.target.value) })}
                />
            </div>
            <div>
                <label className={labelClass}>Position Y</label>
                <input 
                    type="number" 
                    className={inputClass}
                    value={Math.round(selectedElement.y)} 
                    onChange={(e) => updateElement(selectedElement.id, { y: Number(e.target.value) })}
                />
            </div>
          </div>

          {/* Rotation */}
          <div className="mb-4">
             <label className={labelClass}>Rotation</label>
             <div className="flex items-center gap-2">
                <input 
                    type="number" 
                    className={inputClass}
                    value={Math.round(selectedElement.rotation || 0)}
                    onChange={(e) => updateElement(selectedElement.id, { rotation: Number(e.target.value) })}
                />
                <span className="text-gray-500 text-xs">deg</span>
             </div>
          </div>

          {/* Color Picker */}
          <div className="mb-4">
            <label className={labelClass}>Text Color</label>
            <div className="flex items-center gap-2 bg-[#1e1f24] border border-[#2c2d33] rounded p-1">
                <input 
                    type="color" 
                    value={selectedElement.fill} 
                    onChange={(e) => updateElement(selectedElement.id, { fill: e.target.value })}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-none"
                />
                <span className="text-sm uppercase">{selectedElement.fill}</span>
            </div>
          </div>

          {/* Font Controls */}
          {selectedElement.type === 'text' && (
            <>
              <div className="mb-4">
                <label className={labelClass}>Size</label>
                <div className="flex items-center gap-2">
                    <input 
                        type="range" 
                        min="10" max="100"
                        value={selectedElement.fontSize}
                        onChange={(e) => updateElement(selectedElement.id, { fontSize: Number(e.target.value) })}
                        className="flex-1 accent-blue-500 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-xs w-8 text-right">{selectedElement.fontSize}</span>
                </div>
              </div>

              <div className="mb-4">
                <label className={labelClass}>Font</label>
                <select 
                    className={inputClass}
                    value={selectedElement.fontFamily || 'Inter'}
                    onChange={(e) => updateElement(selectedElement.id, { fontFamily: e.target.value })}
                >
                    <option value="Inter">Inter</option>
                    <option value="Arial">Arial</option>
                    <option value="Georgia">Georgia</option>
                    <option value="Courier New">Courier</option>
                </select>
              </div>

              {/* Bold / Italic Toggles */}
              <div className="flex gap-2 bg-[#1e1f24] p-1 rounded w-fit border border-[#2c2d33]">
                <button 
                    className={`p-1.5 rounded hover:bg-gray-700 ${selectedElement.fontWeight === 'bold' ? 'text-blue-400' : 'text-gray-400'}`}
                    onClick={() => updateElement(selectedElement.id, { fontWeight: selectedElement.fontWeight === 'bold' ? 'normal' : 'bold' })}
                >
                    <Bold size={16} />
                </button>
                <button className="p-1.5 rounded hover:bg-gray-700 text-gray-400">
                    <Italic size={16} />
                </button>
                <button className="p-1.5 rounded hover:bg-gray-700 text-gray-400">
                    <AlignLeft size={16} />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Delete Button */}
        <button className="mt-4 w-full border border-red-900 text-red-500 py-2 rounded text-sm hover:bg-red-900/20 flex items-center justify-center gap-2">
            <Trash2 size={16} />
            Delete Element
        </button>
      </div>
    </div>
  );
};

export default Inspector;