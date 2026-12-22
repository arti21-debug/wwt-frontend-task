import { create } from 'zustand'

import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

interface FilterStore {
	/** Фильтры, подтверждённые пользователем. */
	appliedFilters: SearchRequestFilter
	/** Полностью заменяет подтверждённые фильтры. */
	setAppliedFilters: (filters: SearchRequestFilter) => void
}

/** Глобальное хранилище. Незавершённый выбор из модалки сюда не попадает. */
export const useFilterStore = create<FilterStore>()(set => ({
	appliedFilters: [],
	setAppliedFilters: filters => set({ appliedFilters: filters })
}))
