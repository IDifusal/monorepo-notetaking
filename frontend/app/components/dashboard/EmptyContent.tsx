'use client'
import Image from 'next/image'
function EmptyContent() {
  return (
    <div className='flex flex-col items-center justify-center h-full'>
        <Image src='/empty-placeholder.png' alt='empty-content' width={400} height={400} />
        <p className='text-sm text-gray-500'>I’m just here waiting for your charming notes...</p>
    </div>
  )
}

export default EmptyContent