'use client'
import CategorySelector from "@/app/components/common/CategorySelector"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { useCategoryContext } from '@/app/contexts/CategoryContext'
import useContentStore from '@/app/stores/contentStore'
import { bgColorMapWithOpacity, borderColorMap } from '@/app/utils/colorSchema'
import { useMemo, useEffect, useState } from 'react'

interface NoteEditorPageProps {
  noteId?: string
}

function NoteEditorPage({ noteId }: NoteEditorPageProps) {
  const router = useRouter()
  const { selectedCategoryId, setSelectedCategoryId } = useCategoryContext()
  const { categories, notes } = useContentStore()
  
  const formatTimestamp = (date: Date): string => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    const month = months[date.getMonth()]
    const day = date.getDate()
    const year = date.getFullYear()
    
    let hours = date.getHours()
    const minutes = date.getMinutes()
    const ampm = hours >= 12 ? 'pm' : 'am'
    hours = hours % 12
    hours = hours ? hours : 12
    const minutesStr = minutes < 10 ? `0${minutes}` : minutes
    
    return `${month} ${day}, ${year} at ${hours}:${minutesStr}${ampm}`
  }

  const [currentTimestamp, setCurrentTimestamp] = useState<string>(formatTimestamp(new Date()))

  useEffect(() => {
    const updateTimestamp = () => {
      setCurrentTimestamp(formatTimestamp(new Date()))
    }

    updateTimestamp()
    const interval = setInterval(updateTimestamp, 60000)

    return () => clearInterval(interval)
  }, [])

  const note = useMemo(() => {
    if (!noteId) return null
    return notes.find(n => n.id === noteId)
  }, [noteId, notes])

  useEffect(() => {
    if (note) {
      const noteCategory = categories.find(cat => cat.name === note.category)
      if (noteCategory) {
        setSelectedCategoryId(noteCategory.id)
      }
    }
  }, [note, categories, setSelectedCategoryId])

  const selectedCategory = useMemo(() => {
    return categories.find(cat => cat.id === selectedCategoryId)
  }, [categories, selectedCategoryId])

  const editorClassName = useMemo(() => {
    const className = selectedCategory?.className || note?.className || 'thoughts'
    const bgClass = bgColorMapWithOpacity[className] || 'bg-gray-100/50'
    const borderClass = borderColorMap[className] || 'border-gray-300'
    return `border-3 ${bgClass} ${borderClass}`
  }, [selectedCategory, note])

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Start writing your note...',
      }),
    ],
    content: note?.content || '',
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[400px] py-6 px-10',
      },
    },
  })

  useEffect(() => {
    if (editor && note?.content) {
      editor.commands.setContent(note.content)
    }
  }, [editor, note])

  return (
    <div className="p-4 md:p-10 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <CategorySelector />
        <Image 
          onClick={() => router.push('/dashboard')} 
          src='/icon-close.svg' 
          alt='close-icon' 
          width={20} 
          height={20}
          className="cursor-pointer"
        />
      </div>
      <div className={`flex-1 ${editorClassName} rounded-lg overflow-hidden`}>
        <div className="flex p-4 justify-end">
          <span className="text-sm text-black">Last Edited: {currentTimestamp}</span>
        </div>

        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

export default NoteEditorPage
