import React, { useState, useRef, useEffect } from 'react';

const Window = ({ title, children, onClose, initialX = 0, initialY = 0, zIndex = 10, width = 600, height = 400, controlledPosition }) => {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0 });

  // Update position when controlledPosition changes
  useEffect(() => {
    if (controlledPosition && !isDragging) {
      setPosition(controlledPosition);
    }
  }, [controlledPosition, isDragging]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX - position.x,
      startY: e.clientY - position.y,
    };
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragRef.current.startX,
        y: e.clientY - dragRef.current.startY,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <>
      {isDragging && (
        <div
          className="fixed inset-0 z-50"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        />
      )}
      <div
        className="bg-white rounded-[10px] shadow-lg flex flex-col overflow-hidden border border-gray-300 absolute"
        style={{
          width: `${width}px`,
          height: `${height}px`,
          left: '50%',
          top: '50%',
          transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
          zIndex: zIndex,
          '--position-x': `${position.x}px`,
          '--position-y': `${position.y}px`,
          animation: 'macOsPopIn 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), width 0.5s cubic-bezier(0.4, 0, 0.2, 1), height 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {/* Window Bar */}
        <div
          className="bg-[#4a4a4a] text-white px-4 py-2 text-sm text-left font-mono cursor-move select-none flex justify-between items-center"
          onMouseDown={handleMouseDown}
        >
          <span>{title}</span>
          <button
            className="hover:bg-red-500 px-2 py-0.5 rounded transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            [x]
          </button>
        </div>

        {/* Window Body */}
        <div className="flex-1 overflow-auto p-5">
          {children}
        </div>
      </div>
    </>
  );
};

export default Window;

