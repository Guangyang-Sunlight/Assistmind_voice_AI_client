import React from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Header from "@/components/header/header";
import NodePalette from "@/components/call-flow/NodePalette";
import { NodeType, ViewMode } from "@/components/call-flow/types";

interface CallFlowLayoutProps {
  children: React.ReactNode;
  sidebarCollapsed: boolean;
  onSidebarToggle: () => void;
  isMobileMenuOpen?: boolean;
  onMobileMenuClose?: () => void;
  onMobileMenuToggle?: () => void;
  viewMode?: ViewMode;
  nodePaletteProps?: {
    onDragStart?: (e: React.DragEvent, nodeType: NodeType) => void;
    onCreateCustomNode?: () => void;
    isReadOnly?: boolean;
  };
}

export default function CallFlowLayout({
  children,
  sidebarCollapsed,
  onSidebarToggle,
  isMobileMenuOpen = false,
  onMobileMenuClose,
  onMobileMenuToggle,
  viewMode = "visual",
  nodePaletteProps,
}: CallFlowLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <DashboardSidebar
        isCollapsed={sidebarCollapsed}
        onToggle={onSidebarToggle}
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={onMobileMenuClose}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden sm:ml-0">
        {/* Header */}
        <Header onMobileMenuToggle={onMobileMenuToggle} />

        {/* Call Flow Content */}
        <main className="flex-1 flex flex-col overflow-hidden sm:flex-row">
          {/* Node Palette */}
          {nodePaletteProps && <NodePalette {...nodePaletteProps} />}

          {/* Main Content Area */}
          <div
            className={`flex-1 overflow-auto p-0 sm:p-4 lg:p-6 ${
              viewMode === "json" ? "bg-gray-900" : ""
            }`}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
