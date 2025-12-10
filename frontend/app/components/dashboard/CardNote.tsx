'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import DOMPurify from 'dompurify'
import { Note } from '@/app/stores/contentStore'
import dateConverted from '@/app/utils/dateConverted'
import { bgColorMapWithOpacity, borderColorMap } from '@/app/utils/colorSchema'

export default function CardNote({ note }: { note: Note }) {
  const router = useRouter()
  const [sanitizedContent, setSanitizedContent] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const sanitized = DOMPurify.sanitize(note.content)
      setSanitizedContent(sanitized.substring(0, 230) + ' ...')
    }
  }, [note.content])

  const handleClick = () => {
    router.push(`/note/${note.id}`)
  }

  return (
    <div 
      onClick={handleClick}
      className={`border-3 ${bgColorMapWithOpacity[note.className] || 'bg-gray-100/50'} ${borderColorMap[note.className] || 'border-gray-300'} p-4 rounded-md cursor-pointer hover:opacity-80 transition-opacity`}
    >
        <div className="flex gap-2">
            <span className="text-sm text-black font-semibold">{dateConverted(note.created_at)}</span>
            <span className="text-sm text-gray-900">{note.category}</span>
        </div>
      {sanitizedContent && (
        <div 
          className="text-sm text-gray-700 prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: sanitizedContent }}
        />
      )}
    </div>
  )
}