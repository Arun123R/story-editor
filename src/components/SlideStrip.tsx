// src/components/SlideStrip.tsx
import { useStore } from '../store';
import { Plus, Trash2 } from 'lucide-react';

const SlideStrip = () => {
  const { slides, activeSlideIndex, addSlide, removeSlide, changeSlide } = useStore();

  return (
    <div className="h-32 bg-[#0f1014] border-t border-[#2c2d33] flex items-center px-4 gap-4 overflow-x-auto">
      
      {/* List of Slides */}
      {slides.map((slide, index) => {
        const isActive = index === activeSlideIndex;
        
        return (
          <div 
            key={slide.id}
            onClick={() => changeSlide(index)}
            className={`
              relative group shrink-0 w-13.5 h-24 rounded-md cursor-pointer border-2 transition-all
              ${isActive ? 'border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]' : 'border-[#2c2d33] hover:border-gray-500'}
            `}
          >
            {/* Mini Preview (Just background color for now) */}
            <div 
                className="w-full h-full rounded-sm overflow-hidden bg-white relative"
                style={{ backgroundColor: slide.backgroundColor }}
            >
                {/* Element count badge */}
                {slide.elements.length > 0 && (
                     <div className="absolute center inset-0 flex items-center justify-center">
                        <span className="text-[8px] text-gray-400 font-mono">
                            {slide.elements.length} items
                        </span>
                     </div>
                )}
            </div>

            {/* Slide Number Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-400">
                {index + 1}
            </div>

            {/* Delete Button (Only shows on hover, like Storyly) */}
            {slides.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent switching slides when deleting
                  removeSlide(slide.id);
                }}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-red-600"
              >
                <Trash2 size={10} />
              </button>
            )}
          </div>
        );
      })}

      {/* "Add Slide" Button */}
      <button 
        onClick={addSlide}
        className="shrink-0 w-13.5 h-24 border border-dashed border-[#2c2d33] rounded-md flex flex-col items-center justify-center text-gray-500 hover:text-white hover:border-gray-500 transition-colors"
      >
        <Plus size={20} />
        <span className="text-[8px] mt-1">New</span>
      </button>

    </div>
  );
};

export default SlideStrip;