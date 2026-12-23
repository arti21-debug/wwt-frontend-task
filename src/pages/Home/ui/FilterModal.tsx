import { FormEvent, MouseEvent, useState } from 'react'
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

	// Только снимает отметки: сохранённый выбор изменится после подтверждения.
	// Обычный сброс формы не подходит, он вернёт отметки, стоявшие при открытии
	const handleClear = (event: MouseEvent<HTMLButtonElement>) => {
		event.currentTarget.form
			?.querySelectorAll<HTMLInputElement>('input:checked')
			.forEach(input => {
				input.checked = false
			})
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
						<div className="relative flex flex-col items-center justify-center gap-6 pt-8 md:flex-row">
							<Button
								type="submit"
								className="w-46"
							>
								{t('apply')}
							</Button>
							<button
								type="button"
								className="cursor-pointer text-link underline underline-offset-4 md:absolute md:right-0"
								onClick={handleClear}
							>
								{t('clearAll')}
							</button>
						</div>
					</form>
				)}
			</Modal>
		</>
	)
}
