"use client";

import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface MobileFriendlyTooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  className?: string;
}

export const MobileFriendlyTooltip: React.FC<MobileFriendlyTooltipProps> = ({
  children,
  content,
  side = "top",
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState(side);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = undefined;
    }
    setIsOpen(true);
  };

  const handleTouchEnd = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 2000); // Show tooltip for 2 seconds on touch
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = undefined;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  // Calculate optimal position based on available space
  const calculatePosition = () => {
    if (!triggerRef.current || !tooltipRef.current) return side;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Calculate available space more accurately
    const spaceAvailable = {
      top: triggerRect.top - 20,
      bottom: viewportHeight - triggerRect.bottom - 20,
      left: triggerRect.left - 20,
      right: viewportWidth - triggerRect.right - 20,
    };

    // Check if any position would cause overflow
    const wouldOverflow = {
      top: tooltipRect.height > spaceAvailable.top,
      bottom: tooltipRect.height > spaceAvailable.bottom,
      left: tooltipRect.width > spaceAvailable.left,
      right: tooltipRect.width > spaceAvailable.right,
    };

    // Find the best position based on available space, not device type
    const positions = ["top", "bottom", "left", "right"] as const;
    let bestPosition = side;
    let maxSpace = spaceAvailable[side];

    // First, try to find a position that fits without overflow
    for (const pos of positions) {
      if (!wouldOverflow[pos] && spaceAvailable[pos] > 0) {
        return pos; // Use the first position that fits
      }
    }

    // If all positions overflow, choose the one with the most available space
    for (const pos of positions) {
      if (spaceAvailable[pos] > maxSpace) {
        maxSpace = spaceAvailable[pos];
        bestPosition = pos;
      }
    }

    return bestPosition;
  };

  useEffect(() => {
    if (isOpen) {
      const newPosition = calculatePosition();
      setPosition(newPosition);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = undefined;
      }
    };
  }, []);

  const getPositionClasses = (pos: string) => {
    switch (pos) {
      case "top":
        return "bottom-full mb-2";
      case "bottom":
        return "top-full mt-2";
      case "left":
        return "right-full mr-2";
      case "right":
        return "left-full ml-2";
      default:
        return "bottom-full mb-2";
    }
  };

  // Calculate optimal alignment based on available space
  const getOptimalAlignment = (pos: string) => {
    if (!triggerRef.current || !tooltipRef.current) return {};

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    switch (pos) {
      case "top":
      case "bottom": {
        // For vertical positioning, calculate horizontal alignment
        const tooltipWidth = tooltipRect.width;
        const triggerCenter = triggerRect.left + triggerRect.width / 2;
        const leftPosition = triggerCenter - tooltipWidth / 2;

        // Ensure tooltip doesn't go off-screen
        let finalLeft = Math.max(10, leftPosition);
        if (finalLeft + tooltipWidth > viewportWidth - 10) {
          finalLeft = viewportWidth - tooltipWidth - 10;
        }

        return { left: `${finalLeft}px` };
      }
      case "left":
      case "right": {
        // For horizontal positioning, calculate vertical alignment
        const tooltipHeight = tooltipRect.height;
        const triggerCenter = triggerRect.top + triggerRect.height / 2;
        const topPosition = triggerCenter - tooltipHeight / 2;

        // Ensure tooltip doesn't go off-screen
        let finalTop = Math.max(10, topPosition);
        if (finalTop + tooltipHeight > viewportHeight - 10) {
          finalTop = viewportHeight - tooltipHeight - 10;
        }

        return { top: `${finalTop}px` };
      }
      default:
        return {};
    }
  };

  return (
    <div
      ref={triggerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative inline-block"
    >
      {children}
      {isOpen && (
        <div
          ref={tooltipRef}
          className={cn(
            "absolute z-50 overflow-hidden rounded-md border bg-white text-black font-medium shadow-lg",
            getPositionClasses(position),
            className || ""
          )}
          style={{
            // Ensure tooltip doesn't go off-screen
            maxWidth: "min(280px, calc(100vw - 1rem))",
            width: "auto",
            minWidth: "200px",
            maxHeight: "calc(100vh - 1rem)",
            // Prevent horizontal overflow on mobile
            wordWrap: "break-word",
            overflowWrap: "break-word",
            // Apply dynamic positioning
            ...getOptimalAlignment(position),
          }}
        >
          <div className="text-sm leading-relaxed p-2 break-words hyphens-auto">
            {content}
          </div>
        </div>
      )}
    </div>
  );
};
