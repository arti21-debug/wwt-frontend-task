import { FilterItem } from './types/Filter'

/** Имитирует запрос к API: возвращает список фильтров из `filterData.json`. */
export const getFilters = async (): Promise<FilterItem[]> => {
	const { default: data } = await import('@/shared/temp/filterData.json')

	return data.filterItems as FilterItem[]
}
