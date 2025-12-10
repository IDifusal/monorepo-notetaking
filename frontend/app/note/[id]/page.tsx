'use client'
import { use } from 'react'
import NoteEditorPage from '@/app/components/note/NoteEditorPage'

interface NoteEditPageProps {
  params: Promise<{
    id: string
  }>
}

function NoteEditPage({ params }: NoteEditPageProps) {
  const { id } = use(params)
  return <NoteEditorPage noteId={id} />
}

export default NoteEditPage
