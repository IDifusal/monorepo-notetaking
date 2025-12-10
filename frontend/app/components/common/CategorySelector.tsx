'use client'
import React, { useState, useRef, useEffect } from 'react'
import useContentStore from '@/app/stores/contentStore'
import { bgColorMap } from '@/app/utils/colorSchema'
import { useCategoryContext } from '@/app/contexts/CategoryContext'

function CategorySelector() {
  const { categories } = useContentStore()
  const { selectedCategoryId, setSelectedCategoryId } = useCategoryContext()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSelect = (categoryId: string) => {
    setSelectedCategoryId(categoryId)
    setIsOpen(false)
  }

  const selectedCategoryData = categories.find(cat => cat.id === selectedCategoryId)

  return (
    <div className="w-50 relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-max-content flex items-center justify-between gap-2 px-4 py-2 border border-accent rounded-md bg-primary text-sm text-gray-700 hover:border-accent/25 focus:outline-none focus:ring-1 focus:accent focus:border-accent"
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {selectedCategoryData ? (
            <>
              <span className={`w-4 h-4 rounded-full flex-shrink-0 ${bgColorMap[selectedCategoryData.className] || 'bg-gray-400'}`}></span>
              <span className="truncate">{selectedCategoryData.name}</span>
            </>
          ) : (
            <span className="text-gray-500">Select category</span>
          )}
        </div>
        <svg
          className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'transform rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => handleSelect(category.id)}
              className={`bg-primary w-full flex items-center gap-2 px-4 py-2 text-sm text-left hover:bg-accent/50 hover:text-white ${
                selectedCategoryId === category.id ? 'bg-accent/50 text-white' : ''
              }`}
            >
              <span className={`w-4 h-4 rounded-full flex-shrink-0 ${bgColorMap[category.className] || 'bg-gray-400'}`}></span>
              <span className="flex-1 text-gray-700">{category.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default CategorySelector