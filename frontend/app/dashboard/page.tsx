'use client'
import Sidebar from '@/app/components/dashboard/Sidebar'
import EmptyContent from '@/app/components/dashboard/EmptyContent'
import CardNote from '@/app/components/dashboard/CardNote'
import { DataLoader } from '@/app/components/common/DataLoader'
import useContentStore from '@/app/stores/contentStore'
import Button from '../components/common/Button'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { logout } from '../utils/auth-client'

export default function DashboardPage() {
  const { notes, categories, isLoading } = useContentStore()
  const searchParams = useSearchParams()
  const categoryId = searchParams.get('category')
  const router = useRouter()
  const filteredNotes = useMemo(() => {
    if (!categoryId) {
      return notes
    }

    const selectedCategory = categories.find(cat => cat.id === categoryId)
    if (!selectedCategory) {
      return notes
    }

    return notes.filter(note => note.category === selectedCategory.name)
  }, [notes, categories, categoryId])

  return (
    <>
      <DataLoader />
      <div className="flex justify-end pt-6 p-4 gap-4 ">
        <Button type='secondary' onClick={() => router.push('/note')} >
          <div className='flex items-center gap-1 px-2 py-1 cursor-pointer '>
            <Image src='/plus-icon.svg' alt='add-icon' width={20} height={20} />
            <span >Add Note</span>
          </div>
        </Button>
        <Button type='secondary' onClick={logout}>
          <div className='flex items-center gap-1 px-2 py-1 cursor-pointer'>
            <span>Logout</span>
          </div>
        </Button>        
      </div>
      <div className="flex flex-col md:flex-row w-full h-full text-accent p-4 md:p-10 gap-5">
        <div className="w-full md:w-3/12">
          <Sidebar />
        </div>
        <div className="w-full md:w-9/12 flex flex-col">
          {
            isLoading ? (
              <div className='flex items-center justify-center h-full'>
                <p className='text-gray-500'>Loading...</p>
              </div>
            ) : filteredNotes.length > 0 ? (
              <>
                <div className='grid md:grid-cols-2 xl:grid-cols-3 gap-4 mt-6'>
                  {filteredNotes.map((note) => (
                    <CardNote key={note.id} note={note} />
                  ))}
                </div>
              </>
            ) : (
              <EmptyContent />
            )
          }
        </div>
      </div>
    </>
  )
}

