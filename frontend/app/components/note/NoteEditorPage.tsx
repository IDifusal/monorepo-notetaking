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
import { useMemo, useEffect, useState, useRef } from 'react'

interface NoteEditorPageProps {
  noteId?: string
}

function NoteEditorPage({ noteId: initialNoteId }: NoteEditorPageProps) {
  const router = useRouter()
  const { selectedCategoryId, setSelectedCategoryId } = useCategoryContext()
  const { categories, notes, createNote, updateNote } = useContentStore()
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [currentNoteId, setCurrentNoteId] = useState<string | undefined>(initialNoteId)
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const hasInitialContentRef = useRef(false)

  useEffect(() => {
    if (initialNoteId && initialNoteId !== currentNoteId) {
      setCurrentNoteId(initialNoteId)
    }
  }, [initialNoteId, currentNoteId])
  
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

  const [lastEditedTime, setLastEditedTime] = useState<string | null>(null)

  const note = useMemo(() => {
    if (!currentNoteId) return null
    return notes.find(n => n.id === currentNoteId)
  }, [currentNoteId, notes])

  useEffect(() => {
    if (note?.updated_at) {
      const updatedDate = new Date(note.updated_at)
      if (!isNaN(updatedDate.getTime())) {
        setLastEditedTime(formatTimestamp(updatedDate))
      }
    } else {
      setLastEditedTime(formatTimestamp(new Date()))
    }
  }, [note?.updated_at])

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
      hasInitialContentRef.current = true
    }
  }, [editor, note])

  useEffect(() => {
    if (!editor) return;

    const handleUpdate = () => {
      if (!hasInitialContentRef.current) {
        hasInitialContentRef.current = true
        return
      }

      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }

      setSaveStatus('saving')

      saveTimeoutRef.current = setTimeout(async () => {
        const content = editor.getHTML()
        const categoryId = selectedCategoryId ? parseInt(selectedCategoryId) : null

        if (!content.trim()) {
          setSaveStatus('idle')
          return
        }

        try {
          let savedNote
          if (currentNoteId) {
            savedNote = await updateNote(currentNoteId, {
              category: categoryId,
              content,
            })
          } else {
            savedNote = await createNote({
              category: categoryId,
              content,
            })
            if (savedNote) {
              setCurrentNoteId(savedNote.id)
              window.history.replaceState(null, '', `/note/${savedNote.id}`)
            }
          }
          
          if (savedNote?.updated_at) {
            const updatedDate = new Date(savedNote.updated_at)
            if (!isNaN(updatedDate.getTime())) {
              setLastEditedTime(formatTimestamp(updatedDate))
            }
          }
          
          setSaveStatus('saved')
          setTimeout(() => setSaveStatus('idle'), 2000)
        } catch (error) {
          console.error('Error saving note:', error)
          setSaveStatus('idle')
        }
      }, 500)
    }

    editor.on('update', handleUpdate)

    return () => {
      editor.off('update', handleUpdate)
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
    }
  }, [editor, currentNoteId, selectedCategoryId, createNote, updateNote])

  useEffect(() => {
    if (!editor || !hasInitialContentRef.current) return

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
    }

    setSaveStatus('saving')

    saveTimeoutRef.current = setTimeout(async () => {
      const content = editor.getHTML()
      const categoryId = selectedCategoryId ? parseInt(selectedCategoryId) : null

      if (!content.trim()) {
        setSaveStatus('idle')
        return
      }

      try {
        if (currentNoteId) {
          await updateNote(currentNoteId, {
            category: categoryId,
            content,
          })
        } else {
          const newNote = await createNote({
            category: categoryId,
            content,
          })
          if (newNote) {
            setCurrentNoteId(newNote.id)
            window.history.replaceState(null, '', `/note/${newNote.id}`)
          }
        }
        setSaveStatus('saved')
        setTimeout(() => setSaveStatus('idle'), 2000)
      } catch (error) {
        console.error('Error saving note:', error)
        setSaveStatus('idle')
      }
    }, 500)

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
    }
  }, [selectedCategoryId, editor, currentNoteId, createNote, updateNote])

  const getSaveStatusText = () => {
    switch (saveStatus) {
      case 'saving':
        return 'Saving...'
      case 'saved':
        return 'Saved'
      default:
        return null
    }
  }

  return (
    <div className="p-4 md:p-10 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <CategorySelector />
        <div className="flex items-center gap-3">
          {getSaveStatusText() && (
            <span className={`text-sm ${saveStatus === 'saved' ? 'text-green-600' : 'text-gray-500'}`}>
              {getSaveStatusText()}
            </span>
          )}
          <Image 
            onClick={() => router.push('/dashboard')} 
            src='/icon-close.svg' 
            alt='close-icon' 
            width={20} 
            height={20}
            className="cursor-pointer"
          />
        </div>
      </div>
      <div className={`flex-1 ${editorClassName} rounded-lg overflow-hidden`}>
        <div className="flex p-4 justify-end">
          <span className="text-sm text-black">Last Edited: {lastEditedTime || 'Loading...'}</span>
        </div>

        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

export default NoteEditorPage
