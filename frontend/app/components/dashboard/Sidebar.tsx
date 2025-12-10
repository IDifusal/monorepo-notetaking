'use client'
import useContentStore from '@/app/stores/contentStore'
import { bgColorMap } from '@/app/utils/colorSchema'
import { useRouter, useSearchParams } from 'next/navigation'

function Sidebar() {

    const { categories } = useContentStore()
    const searchParams = useSearchParams()
    const selectedCategoryId = searchParams.get('category')
    const router = useRouter()

    const handleCategoryClick = (categoryId: string) => {
        router.push(`/dashboard?category=${categoryId}`)
    }

    return (
        <div className="md:p-6">
            <p onClick={() => router.push('/dashboard')} className='text-sm text-black font-medium cursor-pointer'>All Categories</p>
            {categories.map((category) => (
                <div
                    key={category.id}
                    className={`flex items-center gap-2 my-4 cursor-pointer transition-colors ${selectedCategoryId === category.id ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                        }`}
                    onClick={() => handleCategoryClick(category.id)}
                >
                    <span className={`w-4 h-4 rounded-full ${bgColorMap[category.className] || 'bg-gray-400'}`}></span>
                    <p className={`flex-1 text-sm ${selectedCategoryId === category.id ? 'text-black font-medium' : 'text-gray-500'}`}>{category.name}</p>
                    <span className='text-sm text-gray-500'>{category.count}</span>
                </div>
            ))}
        </div>
    )
}

export default Sidebar