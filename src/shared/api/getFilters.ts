import { FilterItem } from './types/Filter'

// Imitates an API request, replace the body with a real call when it is ready
export const getFilters = async (): Promise<FilterItem[]> => {
	const { default: data } = await import('@/shared/temp/filterData.json')

	return data.filterItems as FilterItem[]
}
