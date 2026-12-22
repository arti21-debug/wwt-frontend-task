import { ReactNode, useId, useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import CloseIcon from '@/shared/assets/icons/close.svg'

/** Отличия двух окон макета: отступы, тень и линия под заголовком. */
const variants = {
	default: {
		dialog: 'lg:pt-20',
		panel: 'py-10',
		header: 'border-b-2 border-grey-200 pb-6'
	},
	confirm: {
		dialog: 'lg:pt-70',
		panel: 'py-8 shadow-dialog',
		header: ''
	}
}

interface ModalProps {
	title: string
	variant?: keyof typeof variants
	onClose: () => void
	children: ReactNode
}

/** Окно поверх страницы. Открыто, пока компонент отрисован. */
export const Modal = ({
	title,
	variant = 'default',
	onClose,
	children
}: ModalProps) => {
	const styles = variants[variant]
	const { t } = useTranslation()
	const titleId = useId()
	const dialogRef = useRef<HTMLDialogElement>(null)

	useLayoutEffect(() => {
		const dialog = dialogRef.current

		dialog?.showModal()

		// Закрываем до удаления из DOM, чтобы браузер вернул фокус на место
		return () => dialog?.close()
	}, [])

	return (
		<dialog
			ref={dialogRef}
			aria-labelledby={titleId}
			className={`size-full max-h-none max-w-none overflow-y-auto bg-transparent px-4 py-10 text-grey-500 backdrop:bg-overlay backdrop:backdrop-blur-overlay lg:pb-20 ${styles.dialog}`}
			onCancel={event => {
				// Esc: окном управляет родитель, поэтому сами его не закрываем
				event.preventDefault()
				onClose()
			}}
		>
			<div
				className={`mx-auto max-w-7xl rounded-2xl bg-white px-4 md:px-8 ${styles.panel}`}
			>
				<header className={`relative px-10 ${styles.header}`}>
					<h2
						id={titleId}
						className="text-center text-headline-lg"
					>
						{title}
					</h2>
					<button
						type="button"
						aria-label={t('close')}
						className="absolute top-1 right-0 -mr-2 cursor-pointer p-2"
						onClick={onClose}
					>
						<CloseIcon aria-hidden />
					</button>
				</header>
				{children}
			</div>
		</dialog>
	)
}
