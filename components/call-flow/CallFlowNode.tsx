import React, { useState, useRef, useEffect } from "react";
import { CallFlowNodeProps } from "./types";
import { NODE_ICONS } from "./constants";

export default function CallFlowNode({
  id,
  type,
  title,
  description,
  color,
  x,
  y,
  isSelected = false,
  isDragging = false,
  onClick,
  onMouseDown,
  connections,
  onConnectionPointMouseDown,
  onConnectionPointMouseEnter,
  onConnectionPointMouseLeave,
  showAllConnectionPoints = false,
  isConnectionCreating = false,
  onNodeResize,
  isConnectionSource = false,
}: CallFlowNodeProps) {
  const [hoveredSide, setHoveredSide] = useState<
    "top" | "left" | "right" | "bottom" | null
  >(null);
  const [isNodeHovered, setIsNodeHovered] = useState(false);
  const nodeRef = useRef<HTMLDivElement>(null);

  // State for mobile node dragging
  const [isMobileDragging, setIsMobileDragging] = useState(false);
  const [mobileDragStart, setMobileDragStart] = useState<{
    x: number;
    y: number;
  } | null>(null);

  // Handle touch start for mobile node dragging
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      e.stopPropagation();

      const touch = e.touches[0];
      setMobileDragStart({ x: touch.clientX, y: touch.clientY });
      setIsMobileDragging(true);

      // Create a proper mouse event that the existing drag system can handle
      const mouseEvent = {
        ...e,
        clientX: touch.clientX,
        clientY: touch.clientY,
        type: "mousedown",
        button: 0, // Left mouse button
        buttons: 1, // Left button pressed
        nativeEvent: e.nativeEvent,
      } as unknown as React.MouseEvent;

      // Call the mouse down handler directly
      onMouseDown?.(mouseEvent);
    }
  };

  // Handle touch move for mobile node dragging
  const handleTouchMove = (e: React.TouchEvent) => {
    if (isMobileDragging && mobileDragStart && e.touches.length === 1) {
      e.stopPropagation();

      const touch = e.touches[0];

      // Create a proper mouse move event
      const mouseEvent = {
        ...e,
        clientX: touch.clientX,
        clientY: touch.clientY,
        type: "mousemove",
        button: 0,
        buttons: 1,
        nativeEvent: e.nativeEvent,
      } as unknown as React.MouseEvent;

      // Dispatch a custom event that FlowCanvas can listen for
      const customEvent = new CustomEvent("mobile-node-drag-move", {
        detail: {
          nodeId: id,
          clientX: touch.clientX,
          clientY: touch.clientY,
          mouseEvent: mouseEvent,
        },
      });
      document.dispatchEvent(customEvent);
    }
  };

  // Handle touch end for mobile node dragging
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isMobileDragging) {
      e.stopPropagation();

      setIsMobileDragging(false);
      setMobileDragStart(null);

      // Create a proper mouse up event
      const mouseEvent = {
        ...e,
        type: "mouseup",
        button: 0,
        buttons: 0,
        nativeEvent: e.nativeEvent,
      } as unknown as React.MouseEvent;

      // Dispatch a custom event that FlowCanvas can listen for
      const customEvent = new CustomEvent("mobile-node-drag-end", {
        detail: {
          nodeId: id,
          mouseEvent: mouseEvent,
        },
      });
      document.dispatchEvent(customEvent);
    }
  };

  // Notify parent component of node dimensions when they change
  useEffect(() => {
    if (nodeRef.current && onNodeResize) {
      let isActive = true;

      const updateDimensions = () => {
        if (!isActive || !nodeRef.current) return;

        const rect = nodeRef.current.getBoundingClientRect();
        if (rect) {
          onNodeResize(id, {
            width: rect.width,
            height: rect.height,
            x: rect.left,
            y: rect.top,
          });
        }
      };

      // Update dimensions immediately
      updateDimensions();

      // Set up ResizeObserver to watch for size changes
      const resizeObserver = new ResizeObserver(updateDimensions);
      resizeObserver.observe(nodeRef.current);

      return () => {
        isActive = false;
        resizeObserver.disconnect();
      };
    }
  }, [id, onNodeResize]); // Remove title and description from dependencies

  // Function to determine which sides should show connection points based on actual connections
  const getConnectionPointSides = () => {
    if (!connections)
      return { top: false, left: false, right: false, bottom: false };

    // Use the detailed connection information if available
    if (connections.sidesWithConnections) {
      return connections.sidesWithConnections;
    }

    // Fallback to showing no connection points by default
    return {
      top: false,
      left: false,
      right: false,
      bottom: false,
    };
  };

  // Get the sides that should show connection points
  const connectionPointSides = getConnectionPointSides();

  // When creating a connection, show all connection points on all nodes
  // When hovering, show connection points on the hovered side
  // When connected, show connection points ONLY for sides that have actual connections
  const shouldShowTopPoint =
    isConnectionCreating ||
    showAllConnectionPoints ||
    hoveredSide === "top" ||
    isNodeHovered ||
    connectionPointSides.top;
  const shouldShowLeftPoint =
    isConnectionCreating ||
    showAllConnectionPoints ||
    hoveredSide === "left" ||
    isNodeHovered ||
    connectionPointSides.left;
  const shouldShowRightPoint =
    isConnectionCreating ||
    showAllConnectionPoints ||
    hoveredSide === "right" ||
    isNodeHovered ||
    connectionPointSides.right;
  const shouldShowBottomPoint =
    isConnectionCreating ||
    showAllConnectionPoints ||
    hoveredSide === "bottom" ||
    isNodeHovered ||
    connectionPointSides.bottom;

  const handleConnectionPointMouseEnter = (
    side: "top" | "left" | "right" | "bottom"
  ) => {
    setHoveredSide(side);
    onConnectionPointMouseEnter?.(side);
  };

  const handleConnectionPointMouseLeave = (
    side: "top" | "left" | "right" | "bottom"
  ) => {
    setHoveredSide(null);
    onConnectionPointMouseLeave?.(side);
  };

  const handleConnectionPointMouseDown = (
    e: React.MouseEvent,
    side: "top" | "left" | "right" | "bottom"
  ) => {
    e.stopPropagation();
    onConnectionPointMouseDown?.(e, side);
  };

  return (
    <div
      className={`absolute cursor-move rounded-xl transition-all duration-200 ${color} ${
        isSelected ? "ring-2 ring-blue-500 ring-offset-2" : ""
      } ${isDragging ? "z-50" : "z-10"} ${
        isMobileDragging ? "ring-2 ring-blue-400 ring-offset-2 shadow-2xl" : ""
      }`}
      style={{
        left: x,
        top: y,
        touchAction: "none", // Prevent default touch behaviors
        userSelect: "none", // Prevent text selection
        WebkitUserSelect: "none", // Safari support
      }}
      onClick={onClick}
      onMouseDown={onMouseDown}
      onMouseEnter={() => setIsNodeHovered(true)}
      onMouseLeave={() => setIsNodeHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      ref={nodeRef}
    >
      <div
        className={`p-3 rounded-xl border-2 min-w-[200px] max-w-[300px] text-white shadow-lg hover:shadow-xl transition-shadow relative ${
          isSelected ? "shadow-2xl" : ""
        } ${
          isConnectionSource
            ? "ring-2 ring-green-500 ring-offset-2 border-green-400"
            : ""
        }`}
      >
        {/* Top connection point */}
        {shouldShowTopPoint && (
          <div
            className={`absolute -top-1.5 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-md border-[3px] border-[#4A48FF] hover:scale-110 transition-transform cursor-crosshair ${
              hoveredSide === "top" ? "ring-2 ring-blue-300 ring-offset-1" : ""
            } ${
              isConnectionCreating
                ? "ring-2 ring-green-400 ring-offset-1 animate-pulse"
                : ""
            } ${
              isConnectionCreating && !isNodeHovered
                ? "border-green-500 bg-green-100"
                : ""
            }`}
            onMouseEnter={() => handleConnectionPointMouseEnter("top")}
            onMouseLeave={() => handleConnectionPointMouseLeave("top")}
            onMouseDown={(e) => handleConnectionPointMouseDown(e, "top")}
            onTouchStart={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleConnectionPointMouseDown(
                e as unknown as React.MouseEvent,
                "top"
              );
            }}
          />
        )}

        {/* Left connection point */}
        {shouldShowLeftPoint && (
          <div
            className={`absolute top-1/2 -left-1.5 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md border-[3px] border-[#4A48FF] hover:scale-110 transition-transform cursor-crosshair ${
              hoveredSide === "left" ? "ring-2 ring-blue-300 ring-offset-1" : ""
            } ${
              isConnectionCreating
                ? "ring-2 ring-green-400 ring-offset-1 animate-pulse"
                : ""
            } ${
              isConnectionCreating && !isNodeHovered
                ? "border-green-500 bg-green-100"
                : ""
            }`}
            onMouseEnter={() => handleConnectionPointMouseEnter("left")}
            onMouseLeave={() => handleConnectionPointMouseLeave("left")}
            onMouseDown={(e) => handleConnectionPointMouseDown(e, "left")}
            onTouchStart={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleConnectionPointMouseDown(
                e as unknown as React.MouseEvent,
                "left"
              );
            }}
          />
        )}

        {/* Right connection point */}
        {shouldShowRightPoint && (
          <div
            className={`absolute top-1/2 -right-1.5 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md border-[3px] border-[#4A48FF] hover:scale-110 transition-transform cursor-crosshair ${
              hoveredSide === "right"
                ? "ring-2 ring-blue-300 ring-offset-1"
                : ""
            } ${
              isConnectionCreating
                ? "ring-2 ring-green-400 ring-offset-1 animate-pulse"
                : ""
            } ${
              isConnectionCreating && !isNodeHovered
                ? "border-green-500 bg-green-100"
                : ""
            }`}
            onMouseEnter={() => handleConnectionPointMouseEnter("right")}
            onMouseLeave={() => handleConnectionPointMouseLeave("right")}
            onMouseDown={(e) => handleConnectionPointMouseDown(e, "right")}
            onTouchStart={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleConnectionPointMouseDown(
                e as unknown as React.MouseEvent,
                "right"
              );
            }}
          />
        )}

        {/* Bottom connection point */}
        {shouldShowBottomPoint && (
          <div
            className={`absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-md border-[3px] border-[#4A48FF] hover:scale-110 transition-transform cursor-crosshair ${
              hoveredSide === "bottom"
                ? "ring-2 ring-blue-300 ring-offset-1"
                : ""
            } ${
              isConnectionCreating
                ? "ring-2 ring-green-400 ring-offset-1 animate-pulse"
                : ""
            } ${
              isConnectionCreating && !isNodeHovered
                ? "border-green-500 bg-green-100"
                : ""
            }`}
            onMouseEnter={() => handleConnectionPointMouseEnter("bottom")}
            onMouseLeave={() => handleConnectionPointMouseLeave("bottom")}
            onMouseDown={(e) => handleConnectionPointMouseDown(e, "bottom")}
            onTouchStart={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleConnectionPointMouseDown(
                e as unknown as React.MouseEvent,
                "bottom"
              );
            }}
          />
        )}

        <div className="flex items-center space-x-2 mb-2 border-b border-gray-200 pb-2">
          <div className="w-10 h-10 border border-gray-400 rounded-xl flex items-center justify-center">
            {NODE_ICONS[type]}
          </div>
          <span className="font-manrope font-bold text-lg text-gray-900">
            {title}
          </span>
        </div>
        {description && (
          <p className="text-base font-manrope font-semibold text-gray-700">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
