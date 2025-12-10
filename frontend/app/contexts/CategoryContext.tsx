'use client'
import React, { createContext, useContext, useState, ReactNode } from 'react'
import useContentStore from '@/app/stores/contentStore'

interface CategoryContextType {
  selectedCategoryId: string | null
  setSelectedCategoryId: (categoryId: string | null) => void
}

const CategoryContext = createContext<CategoryContextType | undefined>(undefined)

export function CategoryProvider({ children }: { children: ReactNode }) {
  const { categories } = useContentStore()
  
  const getDefaultCategoryId = (): string | null => {
    const randomThoughtsCategory = categories.find(cat => cat.id === '2' || cat.name === 'Random Thoughts')
    return randomThoughtsCategory?.id || categories[0]?.id || null
  }
  
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(getDefaultCategoryId())

  React.useEffect(() => {
    if (!selectedCategoryId && categories.length > 0) {
      const defaultId = getDefaultCategoryId()
      if (defaultId) {
        setSelectedCategoryId(defaultId)
      }
    }
  }, [categories, selectedCategoryId])

  return (
    <CategoryContext.Provider value={{ selectedCategoryId, setSelectedCategoryId }}>
      {children}
    </CategoryContext.Provider>
  )
}

export function useCategoryContext() {
  const context = useContext(CategoryContext)
  if (context === undefined) {
    throw new Error('useCategoryContext must be used within a CategoryProvider')
  }
  return context
}
