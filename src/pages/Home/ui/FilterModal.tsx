import { useTranslation } from 'react-i18next'

import { useFilters } from '@/shared/api/useFilters'
import { Button } from '@/shared/ui/Button'
import { Modal } from '@/shared/ui/Modal'

import { FilterSection } from './FilterSection'

interface FilterModalProps {
	onClose: () => void
}

/** Модальное окно с фильтрами. */
export const FilterModal = ({ onClose }: FilterModalProps) => {
	const { t } = useTranslation()
	const { data: filters, isPending, isError } = useFilters()

	return (
		<Modal
			title={t('title')}
			onClose={onClose}
		>
			{isPending && <p className="pt-8 text-center">{t('loading')}</p>}
			{isError && <p className="pt-8 text-center">{t('error')}</p>}
			{filters && (
				// Обработка Apply появится вместе с диалогом подтверждения
				<form onSubmit={event => event.preventDefault()}>
					{filters.map(filter => (
						<FilterSection
							key={filter.id}
							filter={filter}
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
	)
}
