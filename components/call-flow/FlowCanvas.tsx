import React, { useState, useEffect, useCallback } from "react";
import { Bot } from "lucide-react";

import CallFlowNode from "./CallFlowNode";
import { FlowNode, Connection, ConnectionCreationState } from "./types";

interface FlowCanvasProps {
  nodes: FlowNode[];
  connections: Connection[];
  zoom: number;
  selectedNode: string | null;
  draggedNode: string | null;
  onCanvasDrop: (e: React.DragEvent) => void;
  onCanvasDragOver: (e: React.DragEvent) => void;
  onCanvasMouseMove: (e: React.MouseEvent) => void;
  onCanvasMouseUp: () => void;
  onCanvasClick: () => void;
  onNodeClick: (nodeId: string) => void;
  onNodeMouseDown: (e: React.MouseEvent, nodeId: string) => void;
  onNodeMove?: (nodeId: string, newX: number, newY: number) => void;
  onConnectionCreate?: (
    fromNodeId: string,
    toNodeId: string,
    fromSide: string,
    toSide: string
  ) => void;
}

export default function FlowCanvas({
  nodes,
  connections,
  zoom,
  selectedNode,
  draggedNode,
  onCanvasDrop,
  onCanvasDragOver,
  onCanvasMouseMove,
  onCanvasMouseUp,
  onCanvasClick,
  onNodeClick,
  onNodeMouseDown,
  onNodeMove,
  onConnectionCreate,
}: FlowCanvasProps) {
  console.log("FlowCanvas render:", {
    nodesCount: nodes.length,
    connectionsCount: connections.length,
    connections: connections,
    zoom,
  });

  const [connectionState, setConnectionState] =
    useState<ConnectionCreationState>({
      isCreating: false,
      fromNodeId: null,
      fromSide: null,
      mousePosition: null,
    });

  // Track actual node dimensions for accurate connection positioning
  const [nodeDimensions, setNodeDimensions] = useState<
    Record<string, { width: number; height: number; x: number; y: number }>
  >({});

  // Track the node type being dragged for mobile
  const [mobileDraggedNodeType, setMobileDraggedNodeType] = useState<any>(null);
  const [mobileDragTimeout, setMobileDragTimeout] =
    useState<NodeJS.Timeout | null>(null);

  // Debug: Log when mobile dragged node type changes
  useEffect(() => {
    console.log("Mobile dragged node type changed:", mobileDraggedNodeType);
  }, [mobileDraggedNodeType]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (mobileDragTimeout) {
        clearTimeout(mobileDragTimeout);
      }
    };
  }, [mobileDragTimeout]);

  // Clear mobile drag state after a timeout if no drop occurs
  const clearMobileDragState = useCallback(() => {
    console.log("Clearing mobile drag state due to timeout or cancellation");
    setMobileDraggedNodeType(null);
    if (mobileDragTimeout) {
      clearTimeout(mobileDragTimeout);
      setMobileDragTimeout(null);
    }
  }, [mobileDragTimeout]);

  // Set a timeout to clear drag state if no drop occurs
  const startMobileDragTimeout = useCallback(() => {
    // Clear any existing timeout
    if (mobileDragTimeout) {
      clearTimeout(mobileDragTimeout);
    }

    // Set new timeout to clear drag state after 5 seconds
    const timeout = setTimeout(() => {
      console.log("Mobile drag timeout - clearing state");
      setMobileDraggedNodeType(null);
      setMobileDragTimeout(null);
    }, 5000);

    setMobileDragTimeout(timeout);
  }, [mobileDragTimeout]);

  // Handle node dimension updates with debouncing
  const handleNodeResize = useCallback(
    (
      nodeId: string,
      dimensions: { width: number; height: number; x: number; y: number }
    ) => {
      console.log("Node dimensions updated:", { nodeId, dimensions });

      // Check if dimensions have actually changed to prevent unnecessary updates
      setNodeDimensions((prev) => {
        const current = prev[nodeId];
        if (
          current &&
          current.width === dimensions.width &&
          current.height === dimensions.height &&
          current.x === dimensions.x &&
          current.y === dimensions.y
        ) {
          // No change, return same state to prevent re-render
          return prev;
        }

        return {
          ...prev,
          [nodeId]: dimensions,
        };
      });
    },
    []
  );

  // Debounced version of handleNodeResize to prevent rapid successive calls
  const debouncedHandleNodeResize = useCallback(
    (() => {
      let timeoutId: NodeJS.Timeout;
      return (
        nodeId: string,
        dimensions: { width: number; height: number; x: number; y: number }
      ) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          handleNodeResize(nodeId, dimensions);
        }, 50); // 50ms debounce
      };
    })(),
    [handleNodeResize]
  );

  // Update node dimensions when nodes are moved
  // const updateNodePosition = (nodeId: string, newX: number, newY: number) => {
  //   setNodeDimensions((prev) => {
  //     const current = prev[nodeId];
  //     if (current) {
  //       return {
  //         ...prev,
  //         [nodeId]: {
  //           ...current,
  //           x: newX,
  //           y: newY,
  //         },
  //       };
  //     }
  //     return prev;
  //   });
  // };

  // Debug: Log current node dimensions
  // useEffect(() => {
  //   console.log("Current node dimensions:", nodeDimensions);
  // }, [nodeDimensions]);

  // Calculate connection information for each node
  const getNodeConnections = (nodeId: string) => {
    const incoming = connections
      .filter((conn) => conn.to === nodeId)
      .map((conn) => conn.id);
    const outgoing = connections
      .filter((conn) => conn.from === nodeId)
      .map((conn) => conn.id);

    // Get detailed connection information for each side
    const incomingConnections = connections.filter(
      (conn) => conn.to === nodeId
    );
    const outgoingConnections = connections.filter(
      (conn) => conn.from === nodeId
    );

    // Determine which sides have connections
    const sidesWithConnections = {
      top: incomingConnections.some((conn) => conn.toSide === "top"),
      left:
        incomingConnections.some((conn) => conn.toSide === "left") ||
        outgoingConnections.some((conn) => conn.fromSide === "left"),
      right:
        incomingConnections.some((conn) => conn.toSide === "right") ||
        outgoingConnections.some((conn) => conn.fromSide === "right"),
      bottom:
        incomingConnections.some((conn) => conn.toSide === "bottom") ||
        outgoingConnections.some((conn) => conn.fromSide === "bottom"),
    };

    return {
      incoming,
      outgoing,
      sidesWithConnections,
    };
  };

  const handleConnectionPointMouseDown = (
    e: React.MouseEvent,
    nodeId: string,
    side: "top" | "left" | "right" | "bottom"
  ) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("Connection point clicked:", { nodeId, side });

    // If we're already creating a connection, check if this is a valid target
    if (connectionState.isCreating && connectionState.fromNodeId) {
      const fromNodeId = connectionState.fromNodeId;
      const fromSide = connectionState.fromSide!;

      // Don't allow self-connections (same node)
      if (fromNodeId === nodeId) {
        console.log("Cannot connect node to itself");
        setConnectionState({
          isCreating: false,
          fromNodeId: null,
          fromSide: null,
          mousePosition: null,
        });
        return;
      }

      // Check if connection already exists in either direction
      const existingConnection = connections.find(
        (conn) =>
          (conn.from === fromNodeId && conn.to === nodeId) ||
          (conn.from === nodeId && conn.to === fromNodeId)
      );

      if (existingConnection) {
        console.log("Connection already exists between these nodes");
        setConnectionState({
          isCreating: false,
          fromNodeId: null,
          fromSide: null,
          mousePosition: null,
        });
        return;
      }

      // Create the connection
      console.log("Creating connection from", fromNodeId, "to", nodeId);
      onConnectionCreate?.(fromNodeId, nodeId, fromSide, side);

      // Reset connection state
      setConnectionState({
        isCreating: false,
        fromNodeId: null,
        fromSide: null,
        mousePosition: null,
      });
      return;
    }

    // Start creating a new connection
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newState = {
      isCreating: true,
      fromNodeId: nodeId,
      fromSide: side,
      mousePosition: { x, y },
    };

    console.log("Starting connection creation:", newState);
    setConnectionState(newState);
  };

  const handleConnectionPointMouseEnter = (
    side: "top" | "left" | "right" | "bottom"
  ) => {
    // Show connection points on hover
  };

  const handleConnectionPointMouseLeave = (
    side: "top" | "left" | "right" | "bottom"
  ) => {
    // Hide connection points when not hovering
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (connectionState.isCreating) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / zoom;
      const y = (e.clientY - rect.top) / zoom;

      setConnectionState((prev) => ({
        ...prev,
        mousePosition: { x, y },
      }));
    }

    // Call the original canvas mouse move handler
    onCanvasMouseMove(e);
  };

  const handleCanvasMouseUp = (e: React.MouseEvent) => {
    if (connectionState.isCreating) {
      console.log(
        "Connection creation in progress, checking for target node..."
      );

      // Check if we're over a connection point to complete the connection
      const targetNode = nodes.find((node) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const mouseX = (e.clientX - rect.left) / zoom;
        const mouseY = (e.clientY - rect.top) / zoom;

        // Use actual node dimensions or estimate them
        let nodeWidth = nodeDimensions[node.id]?.width;
        let nodeHeight = nodeDimensions[node.id]?.height;

        if (!nodeWidth || !nodeHeight) {
          const titleLength = node.title.length;
          const descriptionLength = node.description?.length || 0;
          nodeWidth = Math.max(
            200,
            Math.min(300, 200 + Math.max(0, titleLength - 20) * 8)
          );
          nodeHeight = Math.max(
            120,
            120 + Math.max(0, descriptionLength - 30) * 1.5
          );
        }

        // Check if mouse is over any of the connection points
        const connectionPoints = [
          { side: "top", x: node.x + nodeWidth / 2, y: node.y - 6 },
          { side: "left", x: node.x - 6, y: node.y + nodeHeight / 2 },
          {
            side: "right",
            x: node.x + nodeWidth + 6,
            y: node.y + nodeHeight / 2,
          },
          {
            side: "bottom",
            x: node.x + nodeWidth / 2,
            y: node.y + nodeHeight + 6,
          },
        ];

        // Check if mouse is within 10px of any connection point
        const isOverConnectionPoint = connectionPoints.some((point) => {
          const distance = Math.sqrt(
            Math.pow(mouseX - point.x, 2) + Math.pow(mouseY - point.y, 2)
          );
          return distance <= 10; // 10px tolerance
        });

        console.log("Checking node connection points:", {
          nodeId: node.id,
          nodePos: { x: node.x, y: node.y },
          mousePos: { x: mouseX, y: mouseY },
          connectionPoints,
          isOverConnectionPoint,
        });

        return isOverConnectionPoint;
      });

      if (
        targetNode &&
        connectionState.fromNodeId &&
        connectionState.fromNodeId !== targetNode.id
      ) {
        console.log(
          "Creating connection from",
          connectionState.fromNodeId,
          "to",
          targetNode.id
        );

        // Create connection with the specific sides that were clicked
        const connectionData = {
          fromNodeId: connectionState.fromNodeId,
          fromSide: connectionState.fromSide!,
          toNodeId: targetNode.id,
          toSide: determineTargetSide(targetNode, e, zoom), // Determine which side of target node
        };

        console.log("Connection data:", connectionData);
        onConnectionCreate?.(
          connectionData.fromNodeId,
          connectionData.toNodeId,
          connectionData.fromSide,
          connectionData.toSide
        );
      } else {
        console.log("No valid target connection point found for connection");
      }

      setConnectionState({
        isCreating: false,
        fromNodeId: null,
        fromSide: null,
        mousePosition: null,
      });
    }

    onCanvasMouseUp();
  };

  // Determine which side of the target node the connection should connect to
  // This function now finds the closest connection point to the mouse position
  const determineTargetSide = (
    targetNode: FlowNode,
    e: React.MouseEvent,
    zoom: number
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / zoom;
    const mouseY = (e.clientY - rect.top) / zoom;

    // Use actual node dimensions or estimate them
    let nodeWidth = nodeDimensions[targetNode.id]?.width;
    let nodeHeight = nodeDimensions[targetNode.id]?.height;

    if (!nodeWidth || !nodeHeight) {
      const titleLength = targetNode.title.length;
      const descriptionLength = targetNode.description?.length || 0;
      nodeWidth = Math.max(
        200,
        Math.min(300, 200 + Math.max(0, titleLength - 20) * 8)
      );
      nodeHeight = Math.max(
        120,
        120 + Math.max(0, descriptionLength - 30) * 1.5
      );
    }

    // Calculate positions of all connection points
    const connectionPoints = [
      { side: "top", x: targetNode.x + nodeWidth / 2, y: targetNode.y - 6 },
      { side: "left", x: targetNode.x - 6, y: targetNode.y + nodeHeight / 2 },
      {
        side: "right",
        x: targetNode.x + nodeWidth + 6,
        y: targetNode.y + nodeHeight / 2,
      },
      {
        side: "bottom",
        x: targetNode.x + nodeWidth / 2,
        y: targetNode.y + nodeHeight + 6,
      },
    ];

    // Find the closest connection point
    let closestPoint = connectionPoints[0];
    let minDistance = Math.sqrt(
      Math.pow(mouseX - closestPoint.x, 2) +
        Math.pow(mouseY - closestPoint.y, 2)
    );

    for (const point of connectionPoints) {
      const distance = Math.sqrt(
        Math.pow(mouseX - point.x, 2) + Math.pow(mouseY - point.y, 2)
      );
      if (distance < minDistance) {
        minDistance = distance;
        closestPoint = point;
      }
    }

    console.log("Target side determination:", {
      mousePos: { x: mouseX, y: mouseY },
      targetNode: { x: targetNode.x, y: targetNode.y },
      closestPoint,
      minDistance,
    });

    return closestPoint.side;
  };

  const getConnectionPointPosition = (
    nodeId: string,
    side: "top" | "left" | "right" | "bottom"
  ) => {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) {
      console.log("Node not found for ID:", nodeId);
      return { x: 0, y: 0 };
    }

    // Use actual node dimensions from state, with fallback to defaults
    // If dimensions aren't available yet, use estimated dimensions based on content
    let nodeWidth = nodeDimensions[nodeId]?.width;
    let nodeHeight = nodeDimensions[nodeId]?.height;

    if (!nodeWidth || !nodeHeight) {
      // Estimate dimensions based on content length and type
      const titleLength = node.title.length;
      const descriptionLength = node.description?.length || 0;

      // Base width: minimum 200px, expand based on content
      nodeWidth = Math.max(
        200,
        Math.min(300, 200 + Math.max(0, titleLength - 20) * 8)
      );

      // Base height: minimum 120px, expand based on description
      nodeHeight = Math.max(
        120,
        120 + Math.max(0, descriptionLength - 30) * 1.5
      );

      console.log("Using estimated dimensions for node:", nodeId, {
        nodeWidth,
        nodeHeight,
        titleLength,
        descriptionLength,
      });
    }

    // Calculate connection point positions relative to the node's actual dimensions
    // The connection points are positioned 6px outside the node boundaries (matching CSS -top-1.5, -left-1.5, etc.)
    let position;
    switch (side) {
      case "top":
        // Connection point is centered horizontally and 6px above the node
        position = { x: node.x + nodeWidth / 2, y: node.y - 6 };
        break;
      case "left":
        // Connection point is centered vertically and 6px left of the node
        position = { x: node.x - 6, y: node.y + nodeHeight / 2 };
        break;
      case "right":
        // Connection point is centered vertically and 6px right of the node
        position = { x: node.x + nodeWidth + 6, y: node.y + nodeHeight / 2 };
        break;
      case "bottom":
        // Connection point is centered horizontally and 6px below the node
        position = { x: node.x + nodeWidth / 2, y: node.y + nodeHeight + 6 };
        break;
      default:
        position = { x: node.x + nodeWidth / 2, y: node.y + nodeHeight / 2 };
    }

    console.log("Connection point position:", {
      nodeId,
      side,
      nodePos: { x: node.x, y: node.y },
      actualDimensions: { width: nodeWidth, height: nodeHeight },
      connectionPointPos: position,
    });

    return position;
  };

  const handleCanvasClick = (e: React.MouseEvent) => {
    // If we're creating a connection and clicked on the canvas (not on a node),
    // cancel the connection creation
    if (connectionState.isCreating) {
      console.log("Cancelling connection creation - clicked on canvas");
      setConnectionState({
        isCreating: false,
        fromNodeId: null,
        fromSide: null,
        mousePosition: null,
      });
      return;
    }

    // Clear mobile drag state if clicking without a proper drag operation
    if (mobileDraggedNodeType) {
      console.log(
        "Canvas clicked while mobile drag state active - clearing state"
      );
      clearMobileDragState();
    }

    // Call the original canvas click handler
    onCanvasClick();
  };

  // Add keyboard event listener for Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && connectionState.isCreating) {
        console.log("Cancelling connection creation - Escape key pressed");
        setConnectionState({
          isCreating: false,
          fromNodeId: null,
          fromSide: null,
          mousePosition: null,
        });
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [connectionState.isCreating]);

  // Handle touch start for mobile drag and drop
  const handleTouchStart = (e: React.TouchEvent) => {
    console.log("Canvas touch start:", e.touches.length);
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      // Store touch position for potential drop handling
      e.currentTarget.setAttribute("data-touch-x", touch.clientX.toString());
      e.currentTarget.setAttribute("data-touch-y", touch.clientY.toString());
      console.log("Touch position stored:", {
        x: touch.clientX,
        y: touch.clientY,
      });
    }
  };

  // Handle touch move for mobile drag and drop
  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      e.currentTarget.setAttribute("data-touch-x", touch.clientX.toString());
      e.currentTarget.setAttribute("data-touch-y", touch.clientY.toString());
    }
  };

  // Handle touch end for mobile drop
  const handleTouchEnd = (e: React.TouchEvent) => {
    console.log("Canvas touch end - checking for drop");
    const touchX = e.currentTarget.getAttribute("data-touch-x");
    const touchY = e.currentTarget.getAttribute("data-touch-y");

    console.log("Mobile touch end:", { touchX, touchY, mobileDraggedNodeType });

    if (touchX && touchY && mobileDraggedNodeType) {
      console.log("Creating synthetic drop event for mobile");

      // Get the canvas rect for proper positioning
      const canvasRect = e.currentTarget.getBoundingClientRect();
      const dropX = parseInt(touchX) - canvasRect.left;
      const dropY = parseInt(touchY) - canvasRect.top;

      console.log("Drop position:", { dropX, dropY, canvasRect });

      // Create a synthetic drop event for mobile with proper node data
      const syntheticDropEvent = {
        ...e,
        type: "drop",
        clientX: parseInt(touchX),
        clientY: parseInt(touchY),
        preventDefault: () => {},
        currentTarget: e.currentTarget,
        dataTransfer: {
          getData: (format: string) => {
            if (format === "application/json") {
              const nodeData = JSON.stringify(mobileDraggedNodeType);
              console.log("Mobile drop data:", { format, nodeData });
              return nodeData;
            }
            return "";
          },
          setData: () => {},
          clearData: () => {},
          setDragImage: () => {},
          effectAllowed: "copy",
          dropEffect: "copy",
        },
      } as unknown as React.DragEvent;

      console.log("Synthetic drop event created:", syntheticDropEvent);

      // Call the canvas drop handler
      if (onCanvasDrop) {
        console.log("Calling onCanvasDrop with synthetic event");
        onCanvasDrop(syntheticDropEvent);
      } else {
        console.log("onCanvasDrop is not available");
      }

      // Reset the mobile dragged node type
      setMobileDraggedNodeType(null);
      clearMobileDragState(); // Clear timeout if drop occurs
    } else {
      console.log("No drop conditions met:", {
        touchX,
        touchY,
        mobileDraggedNodeType,
      });
    }

    // Clean up touch data
    e.currentTarget.removeAttribute("data-touch-x");
    e.currentTarget.removeAttribute("data-touch-y");
  };

  // Listen for mobile drag start from NodePalette
  useEffect(() => {
    const handleMobileDragStart = (e: CustomEvent) => {
      console.log("Mobile drag start event received:", e.detail);
      setMobileDraggedNodeType(e.detail.nodeType);
      startMobileDragTimeout(); // Start the timeout when a drag starts
    };

    // Listen for mobile node drag move events
    const handleMobileNodeDragMove = (e: CustomEvent) => {
      const { nodeId, clientX, clientY, mouseEvent } = e.detail;
      console.log("Mobile node drag move:", { nodeId, clientX, clientY });

      // Find the node being dragged
      const node = nodes.find((n) => n.id === nodeId);
      if (node && draggedNode === nodeId) {
        // Update the node position based on touch movement
        const canvasRect = document
          .querySelector('[data-canvas="true"]')
          ?.getBoundingClientRect();
        if (canvasRect) {
          const newX = clientX - canvasRect.left;
          const newY = clientY - canvasRect.top;

          // Call the existing node move handler
          if (onNodeMove) {
            onNodeMove(nodeId, newX, newY);
          }
        }
      }
    };

    // Listen for mobile node drag end events
    const handleMobileNodeDragEnd = (e: CustomEvent) => {
      const { nodeId, mouseEvent } = e.detail;
      console.log("Mobile node drag end:", { nodeId });

      // If this node is currently being dragged, end the drag
      if (draggedNode === nodeId) {
        // Call the existing mouse up handler to end the drag
        handleCanvasMouseUp(mouseEvent as unknown as React.MouseEvent);
      }
    };

    // Also listen for global touch end to handle drops anywhere on the page
    const handleGlobalTouchEnd = (e: TouchEvent) => {
      if (mobileDraggedNodeType) {
        console.log("Global touch end detected, checking if we should drop");

        // Check if the touch ended over the canvas area
        const canvasElement = document.querySelector('[data-canvas="true"]');
        if (canvasElement) {
          const canvasRect = canvasElement.getBoundingClientRect();
          const touch = e.changedTouches[0];

          if (
            touch.clientX >= canvasRect.left &&
            touch.clientX <= canvasRect.right &&
            touch.clientY >= canvasRect.top &&
            touch.clientY <= canvasRect.bottom
          ) {
            console.log("Touch ended over canvas, creating drop event");

            // Create synthetic drop event
            const syntheticDropEvent = {
              type: "drop",
              clientX: touch.clientX,
              clientY: touch.clientY,
              preventDefault: () => {},
              currentTarget: canvasElement,
              dataTransfer: {
                getData: (format: string) => {
                  if (format === "application/json") {
                    return JSON.stringify(mobileDraggedNodeType);
                  }
                  return "";
                },
                setData: () => {},
                clearData: () => {},
                setDragImage: () => {},
                effectAllowed: "copy",
                dropEffect: "copy",
              },
            } as unknown as React.DragEvent;

            // Call the canvas drop handler
            if (onCanvasDrop) {
              console.log("Calling onCanvasDrop from global touch end");
              onCanvasDrop(syntheticDropEvent);
            }

            // Reset the mobile dragged node type
            setMobileDraggedNodeType(null);
            clearMobileDragState(); // Clear timeout if drop occurs
          } else {
            console.log(
              "Touch ended outside canvas, clearing mobile drag state"
            );
            clearMobileDragState(); // Clear timeout if drop doesn't occur
          }
        } else {
          console.log("Canvas element not found, clearing mobile drag state");
          clearMobileDragState();
        }
      }
    };

    // Listen for touch start outside drag areas to cancel mobile drag
    const handleGlobalTouchStart = (e: TouchEvent) => {
      if (mobileDraggedNodeType) {
        const touch = e.touches[0];
        const nodePaletteElement = document.querySelector(
          '[data-node-palette="true"]'
        );
        const canvasElement = document.querySelector('[data-canvas="true"]');

        let shouldCancel = false;

        // Check if touch started outside both NodePalette and Canvas
        if (nodePaletteElement && canvasElement) {
          const paletteRect = nodePaletteElement.getBoundingClientRect();
          const canvasRect = canvasElement.getBoundingClientRect();

          const inPalette =
            touch.clientX >= paletteRect.left &&
            touch.clientX <= paletteRect.right &&
            touch.clientY >= paletteRect.top &&
            touch.clientY <= paletteRect.bottom;

          const inCanvas =
            touch.clientX >= canvasRect.left &&
            touch.clientX <= canvasRect.right &&
            touch.clientY >= canvasRect.top &&
            touch.clientY <= canvasRect.bottom;

          if (!inPalette && !inCanvas) {
            shouldCancel = true;
          }
        }

        if (shouldCancel) {
          console.log(
            "Touch started outside drag areas - cancelling mobile drag"
          );
          clearMobileDragState();
        }
      }
    };

    document.addEventListener(
      "mobile-drag-start",
      handleMobileDragStart as EventListener
    );
    document.addEventListener(
      "mobile-node-drag-move",
      handleMobileNodeDragMove as EventListener
    );
    document.addEventListener(
      "mobile-node-drag-end",
      handleMobileNodeDragEnd as EventListener
    );
    document.addEventListener("touchend", handleGlobalTouchEnd);
    document.addEventListener("touchstart", handleGlobalTouchStart);

    return () => {
      document.removeEventListener(
        "mobile-drag-start",
        handleMobileDragStart as EventListener
      );
      document.removeEventListener(
        "mobile-node-drag-move",
        handleMobileNodeDragMove as EventListener
      );
      document.removeEventListener(
        "mobile-node-drag-end",
        handleMobileNodeDragEnd as EventListener
      );
      document.removeEventListener("touchend", handleGlobalTouchEnd);
      document.removeEventListener("touchstart", handleGlobalTouchStart);
    };
  }, [
    mobileDraggedNodeType,
    onCanvasDrop,
    startMobileDragTimeout,
    clearMobileDragState,
    draggedNode,
    nodes,
    onNodeMove,
  ]);

  return (
    <div
      className="flex-1 relative overflow-auto"
      style={{ touchAction: "none" }}
      data-canvas="true"
      onDrop={onCanvasDrop}
      onDragOver={onCanvasDragOver}
      onMouseMove={handleCanvasMouseMove}
      onMouseUp={handleCanvasMouseUp}
      onMouseLeave={handleCanvasMouseUp}
      onClick={handleCanvasClick}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="relative w-full h-full"
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "top left",
        }}
      >
        {nodes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <Bot className="w-12 h-12 lg:w-16 lg:h-16 mb-4 text-gray-300" />
            <h3 className="text-base lg:text-lg font-manrope mb-2">
              No flow configured
            </h3>
            <p className="text-sm text-center px-4">
              Add nodes to the canvas to see the flow sequence
            </p>
          </div>
        ) : (
          <>
            {/* Render nodes */}
            {nodes.map((node) => (
              <CallFlowNode
                key={node.id}
                id={node.id}
                type={node.type}
                title={node.title}
                description={node.description}
                color={node.color}
                x={node.x}
                y={node.y}
                onClick={() => onNodeClick(node.id)}
                onMouseDown={(e: React.MouseEvent) =>
                  onNodeMouseDown(e, node.id)
                }
                onNodeResize={debouncedHandleNodeResize}
                isSelected={selectedNode === node.id}
                isDragging={draggedNode === node.id}
                connections={getNodeConnections(node.id)}
                onConnectionPointMouseDown={(e, side) =>
                  handleConnectionPointMouseDown(e, node.id, side)
                }
                onConnectionPointMouseEnter={handleConnectionPointMouseEnter}
                onConnectionPointMouseLeave={handleConnectionPointMouseLeave}
                showAllConnectionPoints={connectionState.isCreating}
                isConnectionCreating={connectionState.isCreating}
                isConnectionSource={connectionState.fromNodeId === node.id}
              />
            ))}

            {/* Render connection lines */}
            {connections.length > 0 && (
              <svg
                className="absolute inset-0 pointer-events-none z-20"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: "top left",
                  width: "100%",
                  height: "100%",
                }}
              >
                {connections.map((connection) => {
                  const fromNode = nodes.find((n) => n.id === connection.from);
                  const toNode = nodes.find((n) => n.id === connection.to);

                  if (!fromNode || !toNode) return null;

                  // Use the actual connection sides from the connection data
                  const fromSide = connection.fromSide || "bottom"; // Default fallback
                  const toSide = connection.toSide || "top"; // Default fallback

                  const fromPos = getConnectionPointPosition(
                    connection.from,
                    fromSide
                  );
                  const toPos = getConnectionPointPosition(
                    connection.to,
                    toSide
                  );

                  console.log("Rendering connection:", {
                    from: connection.from,
                    to: connection.to,
                    fromPos,
                    toPos,
                    fromNode: { x: fromNode.x, y: fromNode.y },
                    toNode: { x: toNode.x, y: toNode.y },
                  });

                  // Calculate control points for curved line
                  // Create a smooth curve by extending control points horizontally
                  const horizontalOffset = Math.abs(toPos.x - fromPos.x) * 0.3; // 30% of horizontal distance
                  const controlPoint1 = {
                    x:
                      fromPos.x +
                      (fromPos.x < toPos.x
                        ? horizontalOffset
                        : -horizontalOffset),
                    y: fromPos.y,
                  };
                  const controlPoint2 = {
                    x:
                      toPos.x +
                      (toPos.x < fromPos.x
                        ? horizontalOffset
                        : -horizontalOffset),
                    y: toPos.y,
                  };

                  // Create curved path using cubic Bezier curve
                  const pathData = `M ${fromPos.x} ${fromPos.y} C ${controlPoint1.x} ${controlPoint1.y} ${controlPoint2.x} ${controlPoint2.y} ${toPos.x} ${toPos.y}`;

                  return (
                    <g key={connection.id}>
                      {/* Curved connection line */}
                      <path
                        d={pathData}
                        stroke="#4A48FF"
                        strokeWidth="3"
                        strokeDasharray="8,4"
                        opacity="0.8"
                        fill="none"
                      />
                    </g>
                  );
                })}
              </svg>
            )}

            {/* Mobile drag indicator */}
            {/* {mobileDraggedNodeType && (
              <div className="absolute top-4 left-4 z-50 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg pointer-events-none">
                <p className="text-sm font-medium">
                  🚀 Mobile Drag Active: {mobileDraggedNodeType.title}
                </p>
                <p className="text-xs opacity-80 mt-1">
                  Touch and drag to canvas, then release to add node
                </p>
              </div>
            )} */}
          </>
        )}
      </div>
    </div>
  );
}
