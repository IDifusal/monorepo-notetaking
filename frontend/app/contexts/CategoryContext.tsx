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
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(categories[0]?.id || null)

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
