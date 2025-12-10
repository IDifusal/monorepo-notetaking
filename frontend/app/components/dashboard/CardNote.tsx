'use client'
import { useMemo } from 'react'
import DOMPurify from 'dompurify'
import { Note } from '@/app/stores/contentStore'
import dateConverted from '@/app/utils/dateConverted'
import { bgColorMapWithOpacity, borderColorMap } from '@/app/utils/colorSchema'

export default function CardNote({ note }: { note: Note }) {
  const sanitizedContent = useMemo(() => {
    if (typeof window === 'undefined') return ''
    return DOMPurify.sanitize(note.content)
  }, [note.content])

  return (
    <div className={`border-3 ${bgColorMapWithOpacity[note.className] || 'bg-gray-100/50'} ${borderColorMap[note.className] || 'border-gray-300'} p-4 rounded-md`}>
        <div className="flex gap-2">
            <span className="text-sm text-gray-500">{dateConverted(note.created_at)}</span>
            <span className="text-sm text-gray-500">{note.category}</span>
        </div>
      <div 
        className="text-sm text-gray-700 prose prose-sm max-w-none"
        dangerouslySetInnerHTML={{ __html: (sanitizedContent).substring(0, 230) + ' ...' }}
      />
    </div>
  )
}