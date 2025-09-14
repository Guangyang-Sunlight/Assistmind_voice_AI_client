import React from "react";
import { Phone, HelpCircle, Zap, MessageSquareText, Redo } from "lucide-react";

import { NodeType } from "./types";

export const NODE_TYPES: NodeType[] = [
  {
    type: "start",
    title: "Start Call",
    description: "Call starts here",
    color: "bg-green-100 border border-green-300",
    icon: <Phone className="w-5 h-5 text-gray-700" />,
  },
  {
    type: "response",
    title: "Response",
    description: "AI delivers a message",
    color: "bg-blue-100 border border-blue-300",
    icon: <MessageSquareText className="w-5 h-5 text-gray-700" />,
  },
  {
    type: "question",
    title: "Ask Question",
    description: "Ask & wait for caller's answer",
    color: "bg-yellow-100 border border-yellow-300",
    icon: <HelpCircle className="w-5 h-5 text-gray-700" />,
  },
  {
    type: "transfer",
    title: "Transfer to Human",
    description: "Transfers the call to a phone number",
    color: "bg-purple-100 border border-purple-300",
    icon: <Redo className="w-5 h-5 text-gray-700" />,
  },
  {
    type: "action",
    title: "Trigger Action",
    description: "Executes external actions",
    color: "bg-red-100 border border-red-300",
    icon: <Zap className="w-5 h-5 text-gray-700" />,
  },
];

export const NODE_TYPE_DISPLAY_NAMES: Record<string, string> = {
  start: "Start Call",
  response: "Response",
  question: "Ask Question",
  transfer: "Transfer to Human",
  action: "Trigger Action",
};

export const NODE_COLORS: Record<string, string> = {
  start: "bg-green-100 border border-green-300",
  response: "bg-blue-100 border border-blue-300",
  question: "bg-yellow-100 border border-yellow-300",
  transfer: "bg-purple-100 border border-purple-300",
  action: "bg-red-100 border border-red-300",
};

export const NODE_ICONS = {
  start: <Phone className="w-5 h-5 text-gray-700" />,
  response: <MessageSquareText className="w-5 h-5 text-gray-700" />,
  question: <HelpCircle className="w-5 h-5 text-gray-700" />,
  transfer: <Redo className="w-5 h-5 text-gray-700" />,
  action: <Zap className="w-5 h-5 text-gray-700" />,
};

export const STORAGE_KEY = "callFlow";
export const DEFAULT_ZOOM = 1;
export const MIN_ZOOM = 0.5;
export const MAX_ZOOM = 2;
export const ZOOM_STEP = 0.1;
