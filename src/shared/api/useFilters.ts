import { useQuery } from '@tanstack/react-query'

import { getFilters } from './getFilters'

/** Загружает и кеширует список доступных фильтров. */
export const useFilters = () =>
	useQuery({
		queryKey: ['filters'],
		queryFn: getFilters,
		// Данные статичны, повторные запросы не нужны
		staleTime: Infinity
	})
