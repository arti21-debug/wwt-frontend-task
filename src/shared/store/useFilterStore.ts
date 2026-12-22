import { create } from 'zustand'

import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

interface FilterStore {
	appliedFilters: SearchRequestFilter
	setAppliedFilters: (filters: SearchRequestFilter) => void
}

export const useFilterStore = create<FilterStore>()(set => ({
	appliedFilters: [],
	setAppliedFilters: filters => set({ appliedFilters: filters })
}))
