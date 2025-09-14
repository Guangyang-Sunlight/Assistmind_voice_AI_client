import React from "react";
import Link from "next/link";
import {
  Eye,
  MoreVertical,
  Flag,
  Play,
  Trash2,
  ArrowUpDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { STATUS_COLORS, TYPE_COLORS } from "./constants";
import { Call } from "./types";

interface CallsTableProps {
  calls: Call[];
  actionMenuOpen: string | null;
  noteMenuOpen: string | null;
  onActionMenuToggle: (callId: string | null) => void;
  onNoteMenuToggle: (callId: string | null) => void;
  onDeleteCall: (callId: string) => void;
}

export default function CallsTable({
  calls,
  actionMenuOpen,
  noteMenuOpen,
  onActionMenuToggle,
  onNoteMenuToggle,
  onDeleteCall,
}: CallsTableProps) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-200 border-none">
            <TableHead className="min-w-32 font-manrope font-bold rounded-l-xl">
              CALLER
            </TableHead>
            <TableHead className="min-w-36 font-manrope font-bold">
              NUMBER
            </TableHead>
            <TableHead className="min-w-44  font-manrope font-bold">
              DATE & TIME
            </TableHead>
            <TableHead className="min-w-32 font-manrope font-bold">
              <div className="flex justify-between items-center w-full space-x-1">
                <span>DURATION</span>
                <ArrowUpDown className="w-4 h-4" />
              </div>
            </TableHead>
            <TableHead className="min-w-32 text-center font-manrope font-bold">
              TYPE
            </TableHead>
            <TableHead className="min-w-32 text-center font-manrope font-bold">
              <div className="flex justify-between items-center w-full space-x-1">
                <span>STATUS</span>
                <ArrowUpDown className="w-4 h-4" />
              </div>
            </TableHead>
            <TableHead className="text-center font-manrope font-bold rounded-r-xl">
              ACTIONS
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {calls.map((call) => (
            <TableRow
              key={call.id}
              className="hover:bg-gray-50 cursor-pointer"
              onClick={() => (window.location.href = `/calls/${call.id}`)}
            >
              <TableCell className="font-manrope font-bold">
                {call.caller}
              </TableCell>
              <TableCell className="font-manrope font-medium">
                {call.number}
              </TableCell>
              <TableCell className="font-manrope font-medium">
                {call.dateTime}
              </TableCell>
              <TableCell className="text-center font-manrope font-medium">
                {call.duration}
              </TableCell>
              <TableCell className="text-center">
                <Badge className={`${TYPE_COLORS[call.type]} cursor-pointer`}>
                  {call.type.charAt(0).toUpperCase() + call.type.slice(1)}
                </Badge>
              </TableCell>
              <TableCell className="text-center">
                <Badge
                  className={`${STATUS_COLORS[call.status]}} cursor-pointer`}
                >
                  {call.status.charAt(0).toUpperCase() + call.status.slice(1)}
                </Badge>
              </TableCell>
              <TableCell>
                <div
                  className="flex items-center space-x-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Link href={`/calls/${call.id}`}>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </Link>

                  {/* Action Menu Dropdown */}
                  <DropdownMenu
                    open={actionMenuOpen === call.id}
                    onOpenChange={(open) =>
                      onActionMenuToggle(open ? call.id : null)
                    }
                  >
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-48 bg-white rounded-lg shadow-lg border border-gray-200">
                      <DropdownMenuItem className="flex items-center space-x-3 px-4 py-3 text-gray-900 hover:bg-gray-50 cursor-pointer">
                        <Play className="w-4 h-4" />
                        <span className="text-base font-manrope">
                          Play audio
                        </span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="flex items-center space-x-3 px-4 py-3 text-gray-900 hover:bg-gray-50 cursor-pointer"
                        onClick={() => onDeleteCall(call.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                        <span className="text-base font-manrope">
                          Delete Record
                        </span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  {/* Note Menu Dropdown */}
                  <DropdownMenu
                    open={noteMenuOpen === call.id}
                    onOpenChange={(open) =>
                      onNoteMenuToggle(open ? call.id : null)
                    }
                  >
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`h-8 w-8 p-0 ${
                          call.isFlagged ? "text-red-500" : "text-gray-400"
                        }`}
                      >
                        <Flag className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-60 bg-white rounded-lg shadow-lg border border-gray-200 p-3">
                      <div className="text-sm text-gray-700 leading-relaxed">
                        This is your AI agent&rsquo;s default behavior -
                        automatically generated based on your setup. You can
                        tweak it below or launch your agent as is.
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
