import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/shared/ui/Button'

import { FilterModal } from './FilterModal'

export const App = () => {
	const { t } = useTranslation('home')
	const [isFilterOpen, setIsFilterOpen] = useState(false)

	return (
		<main className="flex min-h-dvh w-full flex-col items-center justify-center p-4">
			<h1 className="mb-12 text-center text-6xl text-gray-600">{t('title')}</h1>
			<Button
				className="w-46"
				onClick={() => setIsFilterOpen(true)}
			>
				{t('openFilter')}
			</Button>
			{isFilterOpen && <FilterModal onClose={() => setIsFilterOpen(false)} />}
		</main>
	)
}
