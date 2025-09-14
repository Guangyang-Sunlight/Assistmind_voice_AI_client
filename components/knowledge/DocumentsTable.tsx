import React from 'react'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { getFileIcon, getStatusColor } from './utils'
import { Document } from './types'
import DocumentActions from './DocumentActions'
import DocumentCard from './DocumentCard'

interface DocumentsTableProps {
  documents: Document[]
  onToggleActive: (id: number) => void
  onView: (doc: Document) => void
  onDelete: (id: number) => void
}

export default function DocumentsTable({
  documents,
  onToggleActive,
  onView,
  onDelete
}: DocumentsTableProps) {
  return (
    <div className="overflow-x-auto">
      {/* Desktop Table */}
      <table className="w-full table">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="min-w-60 truncate text-left py-3 px-4 font-medium text-gray-900 bg-gray-200 rounded-l-lg">
              FILE NAME
            </th>
            <th className="min-w-20 truncate text-center py-3 px-4 font-medium text-gray-900 bg-gray-200">
              TYPE
            </th>
            <th className="min-w-28 truncate text-center py-3 px-4 font-medium text-gray-900 bg-gray-200">
              SIZE
            </th>
            <th className="min-w-20 truncate text-center py-3 px-4 font-medium text-gray-900 bg-gray-200">
              UPLOAD DATE
            </th>
            <th className="min-w-20 truncate text-center py-3 px-4 font-medium text-gray-900 bg-gray-200">
              STATUS
            </th>
            <th className="min-w-32 truncate text-center py-3 px-4 font-medium text-gray-900 bg-gray-200">
              ACTIVE FOR CALL
            </th>
            <th className="min-w-20 truncate text-center py-3 px-4 font-medium text-gray-900 bg-gray-200 rounded-r-lg">
              ACTIONS
            </th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc) => {
            const FileIcon = getFileIcon(doc.type);
            return (
              <tr
                key={doc.id}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <FileIcon className="h-4 w-4" />
                    <span className="text-base text-gray-900">
                      {doc.fileName}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className="text-base text-gray-600">{doc.type}</span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className="text-base text-gray-600">{doc.size}</span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className="text-base text-gray-600">
                    {doc.uploadDate}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <Badge
                    className={`${getStatusColor(
                      doc.status
                    )} text-xs px-2 py-1 rounded-full`}
                  >
                    {doc.status}
                  </Badge>
                </td>
                <td className="py-3 px-4 text-center">
                  <Switch
                    checked={doc.isActive}
                    onCheckedChange={() => onToggleActive(doc.id)}
                  />
                </td>
                <td className="py-3 px-4 text-center">
                  <DocumentActions
                    document={doc}
                    onView={onView}
                    onDelete={onDelete}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
   </div>
  );
}