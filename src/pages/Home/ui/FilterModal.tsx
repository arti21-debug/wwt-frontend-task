import { FormEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'
import { useFilters } from '@/shared/api/useFilters'
import { useFilterStore } from '@/shared/store/useFilterStore'
import { Button } from '@/shared/ui/Button'
import { Modal } from '@/shared/ui/Modal'

import { getSelectedFilters } from '../lib/getSelectedFilters'
import { ConfirmDialog } from './ConfirmDialog'
import { FilterSection } from './FilterSection'

interface FilterModalProps {
	onClose: () => void
}

/** Модальное окно с фильтрами. */
export const FilterModal = ({ onClose }: FilterModalProps) => {
	const { t } = useTranslation()
	const { data: filters = [], isPending, isError } = useFilters()
	const { appliedFilters, setAppliedFilters } = useFilterStore()

	// Новый выбор, который ждёт подтверждения. Пока он есть, открыт диалог
	const [newFilters, setNewFilters] = useState<SearchRequestFilter | null>(null)

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		setNewFilters(getSelectedFilters(event.currentTarget, filters))
	}

	return (
		<>
			{/* Стоит первым, чтобы закрыться раньше модалки и не потерять фокус */}
			{newFilters && (
				<ConfirmDialog
					onConfirm={() => {
						setAppliedFilters(newFilters)
						onClose()
					}}
					onCancel={onClose}
					onClose={() => setNewFilters(null)}
				/>
			)}
			<Modal
				title={t('title')}
				onClose={onClose}
			>
				{isPending && <p className="pt-8 text-center">{t('loading')}</p>}
				{isError && <p className="pt-8 text-center">{t('error')}</p>}
				{filters.length > 0 && (
					<form onSubmit={handleSubmit}>
						{filters.map(filter => (
							<FilterSection
								key={filter.id}
								filter={filter}
								selectedIds={
									appliedFilters.find(({ id }) => id === filter.id)
										?.optionsIds ?? []
								}
							/>
						))}
						<div className="flex justify-center pt-8">
							<Button
								type="submit"
								className="w-46"
							>
								{t('apply')}
							</Button>
						</div>
					</form>
				)}
			</Modal>
		</>
	)
}
