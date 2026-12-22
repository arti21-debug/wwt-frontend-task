import { FilterItem } from '@/shared/api/types/Filter'
import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

/** Собирает отмеченные опции формы. Фильтры без отметок в результат не входят. */
export const getSelectedFilters = (
	form: HTMLFormElement,
	filters: FilterItem[]
): SearchRequestFilter => {
	const formData = new FormData(form)

	return filters
		.map(({ id, type }) => ({
			id,
			type,
			optionsIds: formData.getAll(id).map(String)
		}))
		.filter(({ optionsIds }) => optionsIds.length > 0)
}
