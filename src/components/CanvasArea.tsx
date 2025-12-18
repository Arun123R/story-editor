import { useRef, useEffect } from 'react';
import { Stage, Layer, Rect, Text, Transformer } from 'react-konva';
import { useStore } from '../store';
import { Plus, Trash2, Copy, ChevronLeft, ChevronRight } from 'lucide-react';

const CanvasArea = () => {
  const { 
    slides, 
    activeSlideIndex, 
    selectedElementId, 
    selectElement, 
    updateElement, 
    addSlide, 
    removeSlide, 
    changeSlide 
  } = useStore();

  const slide = slides[activeSlideIndex];
  
  const trRef = useRef<unknown>(null);
  const layerRef = useRef<unknown>(null);

  const checkDeselect = (e: unknown) => {
    const clickedOnEmpty = e.target === e.target.getStage();
    if (clickedOnEmpty) selectElement(null);
  };

  useEffect(() => {
    if (selectedElementId && layerRef.current && trRef.current) {
      const selectedNode = layerRef.current.findOne('#' + selectedElementId);
      if (selectedNode) {
        trRef.current.nodes([selectedNode]);
        trRef.current.getLayer().batchDraw();
      }
    }
  }, [selectedElementId]);

  // Handlers for navigation
  const handlePrev = () => {
    if (activeSlideIndex > 0) {
        changeSlide(activeSlideIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeSlideIndex < slides.length - 1) {
        changeSlide(activeSlideIndex + 1);
    }
  };

  return (
    <div className="w-full h-screen  flex flex-col items-center justify-center bg-[#18191d]">
      
      {/* Scrollable Container */}
      <div className="flex items-center gap-8 px-10 max-w-full overflow-x-auto pb-4 pt-8">
        
        {/* 1. LEFT NAVIGATION BUTTON */}
        <button 
            onClick={handlePrev}
            disabled={activeSlideIndex === 0}
            className={`
                shrink-0 w-12 h-12 rounded-full border border-[#2c2d33] flex items-center justify-center transition-all
                ${activeSlideIndex === 0 
                    ? 'bg-transparent text-gray-700 cursor-not-allowed border-transparent' 
                    : 'bg-[#1e1f24] text-white hover:bg-[#00d0e6] hover:text-black hover:border-[#00d0e6] cursor-pointer shadow-lg'}
            `}
        >
            <ChevronLeft size={24} />
        </button>

        {/* 2. ACTIVE SLIDE (Center) */}
        <div className="relative shrink-0">
            {/* Header Controls */}
            <div className="absolute -top-10 left-0 right-0 flex justify-between items-center text-gray-400">
                <div className="bg-[#1e1f24] px-3 py-1 rounded text-xs border border-[#2c2d33] text-white font-mono flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00d0e6]"></span>
                    Slide {activeSlideIndex + 1} of {slides.length}
                </div>
                <div className="flex gap-2">
                    <button className="p-1.5 bg-[#1e1f24] border border-[#2c2d33] rounded hover:text-white transition-colors"><Copy size={14} /></button>
                    <button 
                        onClick={() => removeSlide(slide.id)} 
                        className="p-1.5 bg-[#1e1f24] border border-[#2c2d33] rounded hover:text-red-500 hover:border-red-900 transition-colors"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>

            {/* The Canvas */}
            <div className="shadow-2xl rounded-lg overflow-hidden border-[3px] border-[#00d0e6]">
                <Stage width={360} height={640} onMouseDown={checkDeselect} onTouchStart={checkDeselect} className="bg-white">
                <Layer ref={layerRef}>
                    <Rect width={360} height={640} fill={slide.backgroundColor} />
                    {slide.elements.map((el) => {
                        const commonProps = {
                            key: el.id, id: el.id, x: el.x, y: el.y, rotation: el.rotation || 0, draggable: true,
                            onClick: () => selectElement(el.id), onTap: () => selectElement(el.id),
                            onDragEnd: (e: unknown) => updateElement(el.id, { x: e.target.x(), y: e.target.y() }),
                        };
                        if (el.type === 'text') return <Text {...commonProps} text={el.content} fontSize={el.fontSize} fill={el.fill} fontFamily={el.fontFamily} fontStyle={el.fontWeight} />;
                        if (el.type === 'shape') return <Rect {...commonProps} width={el.width} height={el.height} fill={el.fill} onTransformEnd={(e) => { const node = e.target; updateElement(el.id, { x: node.x(), y: node.y(), width: node.width() * node.scaleX(), height: node.height() * node.scaleY(), rotation: node.rotation() }); node.scaleX(1); node.scaleY(1); }} />;
                        return null;
                    })}
                    {selectedElementId && <Transformer ref={trRef} />}
                </Layer>
                </Stage>
            </div>
        </div>

        {/* 3. RIGHT NAVIGATION BUTTON */}
        <button 
            onClick={handleNext}
            disabled={activeSlideIndex === slides.length - 1}
            className={`
                shrink-0 w-12 h-12 rounded-full border border-[#2c2d33] flex items-center justify-center transition-all
                ${activeSlideIndex === slides.length - 1 
                    ? 'bg-transparent text-gray-700 cursor-not-allowed border-transparent' 
                    : 'bg-[#1e1f24] text-white hover:bg-[#00d0e6] hover:text-black hover:border-[#00d0e6] cursor-pointer shadow-lg'}
            `}
        >
            <ChevronRight size={24} />
        </button>

        {/* 4. SEPARATOR LINE */}
        <div className="h-40 w-px bg-[#2c2d33] mx-2"></div>

        {/* 5. ADD NEW SLIDE (Always visible at the end) */}
        <div 
            onClick={addSlide}
            className="shrink-0 w-50 h-88 border-2 border-dashed border-[#2c2d33] rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#00d0e6] hover:bg-[#1e1f24]/50 transition-all group opacity-60 hover:opacity-100"
        >
             <div className="w-12 h-12 rounded-full bg-[#1e1f24] flex items-center justify-center group-hover:bg-[#00d0e6] transition-colors shadow-lg">
                <Plus size={24} className="text-gray-400 group-hover:text-black" />
             </div>
             <span className="mt-4 text-xs text-gray-500 font-medium group-hover:text-white uppercase tracking-wider">New Slide</span>
        </div>

      </div>
    </div>
  );
};

export default CanvasArea;