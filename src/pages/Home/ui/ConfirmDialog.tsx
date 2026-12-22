import { useTranslation } from 'react-i18next'

import { Button } from '@/shared/ui/Button'
import { Modal } from '@/shared/ui/Modal'

interface ConfirmDialogProps {
	onConfirm: () => void
	onCancel: () => void
	onClose: () => void
}

/** Подтверждение: применить новый выбор или оставить прежний. */
export const ConfirmDialog = ({
	onConfirm,
	onCancel,
	onClose
}: ConfirmDialogProps) => {
	const { t } = useTranslation()

	return (
		<Modal
			variant="confirm"
			title={t('confirmTitle')}
			onClose={onClose}
		>
			<div className="flex flex-col justify-center gap-4 pt-10 sm:flex-row sm:gap-8 lg:pt-30">
				<Button
					variant="secondary"
					className="sm:w-70"
					onClick={onCancel}
				>
					{t('useOld')}
				</Button>
				<Button
					className="sm:w-70"
					onClick={onConfirm}
				>
					{t('applyNew')}
				</Button>
			</div>
		</Modal>
	)
}
