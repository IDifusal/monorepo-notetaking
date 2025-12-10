'use client'
import useContentStore from '@/app/stores/contentStore'
import { bgColorMap } from '@/app/utils/colorSchema'

function Sidebar() {

    const { categories } = useContentStore()

    return (
        <div className="md:p-6">
            <p className='text-sm text-black font-medium'>All Categories</p>
            {categories.map((category) => (
                <div key={category.id} className='flex items-center gap-2 my-4'>
                    <span className={`w-4 h-4 rounded-full ${bgColorMap[category.className] || 'bg-gray-400'}`}></span>  <p className='flex-1 text-sm text-gray-500'>{category.name}</p>
                    <span className='text-sm text-gray-500'>{category.count}</span>
                </div>
            ))}
        </div>
    )
}

export default Sidebar