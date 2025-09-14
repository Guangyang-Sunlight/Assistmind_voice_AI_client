import React from 'react'
import { Eye, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Document } from './types'

interface DocumentActionsProps {
  document: Document
  onView: (doc: Document) => void
  onDelete: (id: number) => void
}

export default function DocumentActions({ document, onView, onDelete }: DocumentActionsProps) {
  return (
    <div className="flex justify-end items-center space-x-2 w-full">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-14 bg-[#9A9A9A26] rounded-full"
        onClick={() => onView(document)}
      >
        <Eye className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-14 bg-[#9A9A9A26] text-[#f36666] hover:text-red-500 rounded-full"
        onClick={() => onDelete(document.id)}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}