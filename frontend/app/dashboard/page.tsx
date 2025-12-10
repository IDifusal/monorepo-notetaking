'use client'
import Sidebar from '@/app/components/dashboard/Sidebar'
import EmptyContent from '@/app/components/dashboard/EmptyContent'
import CardNote from '@/app/components/dashboard/CardNote'
import useContentStore from '@/app/stores/contentStore'
import Button from '../components/common/Button'
import Image from 'next/image'

export default function DashboardPage() {

  const { notes } = useContentStore()

  return (

    <div className="flex flex-col md:flex-row w-full h-full text-accent p-4 md:p-10 gap-5">
      <div className="w-full md:w-3/12">
        <Sidebar />
      </div>
      <div className="w-full md:w-9/12 flex flex-col">
        <Button type='secondary' onClick={() => { console.log('add note') }}>
          <div className='flex items-center gap-1 px-2 py-1'>
            <Image src='/plus-icon.svg' alt='add-icon' width={20} height={20} />
            <span>Add Note</span>
          </div>
        </Button>
        {
          notes.length > 0 ? (
            <>
              <div className='grid md:grid-cols-2 xl:grid-cols-3 gap-4 mt-6'>
                {notes.map((note) => (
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
  )
}

