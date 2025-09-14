import React, { useState, useRef } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NodeType } from "./types";
import { NODE_TYPES } from "./constants";

interface NodePaletteProps {
  onDragStart?: (e: React.DragEvent, nodeType: NodeType) => void;
  onCreateCustomNode?: () => void;
  isReadOnly?: boolean;
}

export default function NodePalette({
  onDragStart,
  onCreateCustomNode,
  isReadOnly = false,
}: NodePaletteProps) {
  const [draggedNodeType, setDraggedNodeType] = useState<NodeType | null>(null);
  const [touchStartPos, setTouchStartPos] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const dragPreviewRef = useRef<HTMLDivElement>(null);

  // Handle touch start for mobile drag
  const handleTouchStart = (e: React.TouchEvent, nodeType: NodeType) => {
    console.log("Mobile touch start in NodePalette:", nodeType);
    const touch = e.touches[0];
    setTouchStartPos({ x: touch.clientX, y: touch.clientY });
    setDraggedNodeType(nodeType);

    // Dispatch custom event to notify FlowCanvas about mobile drag start
    const customEvent = new CustomEvent("mobile-drag-start", {
      detail: { nodeType },
    });
    console.log("Dispatching mobile drag start event:", {
      nodeType,
      customEvent,
    });
    document.dispatchEvent(customEvent);

    // Don't call preventDefault() - let the browser handle it naturally
  };

  // Handle touch move for mobile drag
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!draggedNodeType || !touchStartPos || !dragPreviewRef.current) return;

    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStartPos.x;
    const deltaY = touch.clientY - touchStartPos.y;

    // Move the drag preview
    if (dragPreviewRef.current) {
      dragPreviewRef.current.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      dragPreviewRef.current.style.opacity = "0.8";
    }

    // Don't call preventDefault() - let the browser handle it naturally
  };

  // Handle touch end for mobile drag - don't call onDragStart here
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!draggedNodeType) return;

    console.log("Mobile touch end in NodePalette - resetting state");

    // Reset state
    setDraggedNodeType(null);
    setTouchStartPos(null);

    if (dragPreviewRef.current) {
      dragPreviewRef.current.style.transform = "";
      dragPreviewRef.current.style.opacity = "";
    }

    // Clean up any touch-related attributes
    if (e.currentTarget) {
      e.currentTarget.removeAttribute("data-touch-x");
      e.currentTarget.removeAttribute("data-touch-y");
    }
  };

  return (
    <div
      className="m-4 max-h-[360px] w-auto bg-white border-none border-gray-200 p-4 overflow-y-auto touch-pan-y rounded-2xl shadow-md sm:w-80 sm:rounded-none sm:border-r sm:shadow-none sm:p-6 sm:max-h-none sm:m-0"
      data-node-palette="true"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold font-manrope text-gray-900 mb-2 lg:text-3xl">
          Node Palette
        </h2>
        <p className="text-base font-semibold font-manrope text-gray-700">
          Drag blocks to canvas
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-2xl font-bold font-manrope text-gray-700 mb-3 lg:text-xl">
            Logic Blocks
          </h3>
          <div className="space-y-3">
            {NODE_TYPES.map((nodeType) => (
              <div
                key={nodeType.type}
                draggable={!isReadOnly && !!onDragStart}
                onDragStart={
                  !isReadOnly && onDragStart
                    ? (e) => onDragStart(e, nodeType)
                    : undefined
                }
                onTouchStart={
                  !isReadOnly && onDragStart
                    ? (e) => handleTouchStart(e, nodeType)
                    : undefined
                }
                onTouchMove={
                  !isReadOnly && onDragStart ? handleTouchMove : undefined
                }
                onTouchEnd={
                  !isReadOnly && onDragStart ? handleTouchEnd : undefined
                }
                className={`p-3 border border-gray-200 rounded-xl sm:p-4 ${
                  nodeType.color
                } ${
                  !isReadOnly && onDragStart
                    ? "cursor-move hover:border-gray-300 transition-colors hover:shadow-md touch-manipulation select-none"
                    : ""
                }`}
                style={{
                  touchAction: !isReadOnly && onDragStart ? "none" : "auto",
                }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 border border-gray-400 rounded-xl flex items-center justify-center">
                    {nodeType.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-manrope font-bold text-gray-900">
                      {nodeType.title}
                    </h4>
                    <p className="text-sm font-manrope font-semibold text-gray-600">
                      {nodeType.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* <div className="pt-4">
          <Button
            variant="outline"
            className="w-full rounded-full text-[#4A48FF] bg-[#EDEDFF] hover:bg-purple-50 font-bold font-manrope"
            onClick={onCreateCustomNode}
            disabled={isReadOnly}
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Custom Node
          </Button>
        </div> */}
      </div>

      {/* Drag preview for mobile */}
      {draggedNodeType && (
        <div
          ref={dragPreviewRef}
          className="fixed pointer-events-none z-50 opacity-0 transition-opacity duration-200"
          style={{
            left: touchStartPos?.x || 0,
            top: touchStartPos?.y || 0,
          }}
        >
          <div
            className={`p-4 border border-gray-200 rounded-xl ${draggedNodeType.color} shadow-lg`}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 border border-gray-400 rounded-xl flex items-center justify-center">
                {draggedNodeType.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-manrope font-bold text-gray-900">
                  {draggedNodeType.title}
                </h4>
                <p className="text-sm font-manrope font-semibold text-gray-600">
                  {draggedNodeType.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
