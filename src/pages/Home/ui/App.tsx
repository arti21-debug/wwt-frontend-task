import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useFilterStore } from '@/shared/store/useFilterStore'
import { Button } from '@/shared/ui/Button'

import { FilterModal } from './FilterModal'

export const App = () => {
	const { t } = useTranslation('home')
	const [isFilterOpen, setIsFilterOpen] = useState(false)
	const appliedFilters = useFilterStore(state => state.appliedFilters)

	return (
		<main className="flex min-h-dvh w-full flex-col items-center justify-center p-4">
			<h1 className="mb-12 text-center text-4xl text-gray-600 md:text-6xl">
				{t('title')}
			</h1>
			<Button
				className="w-46"
				onClick={() => setIsFilterOpen(true)}
			>
				{t('openFilter')}
			</Button>
			<section className="mt-12 max-w-full text-grey-500">
				<h2 className="mb-6 text-center text-headline-md">
					{t('appliedFilters')}
				</h2>
				{/* Отладочный вывод: 2 это отступ в пробелах */}
				<pre className="overflow-x-auto">
					{JSON.stringify(appliedFilters, null, 2)}
				</pre>
			</section>
			{isFilterOpen && <FilterModal onClose={() => setIsFilterOpen(false)} />}
		</main>
	)
}
