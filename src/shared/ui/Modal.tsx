import { ReactNode, useId, useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import CloseIcon from '@/shared/assets/icons/close.svg'

interface ModalProps {
	title: string
	onClose: () => void
	children: ReactNode
}

/** Окно поверх страницы. Открыто, пока компонент отрисован. */
export const Modal = ({ title, onClose, children }: ModalProps) => {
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
			className="size-full max-h-none max-w-none overflow-y-auto bg-transparent px-4 py-10 text-grey-500 backdrop:bg-overlay backdrop:backdrop-blur-overlay lg:py-20"
			onCancel={event => {
				// Esc: окном управляет родитель, поэтому сами его не закрываем
				event.preventDefault()
				onClose()
			}}
		>
			<div className="mx-auto max-w-7xl rounded-2xl bg-white px-4 py-10 md:px-8">
				<header className="relative border-b-2 border-grey-200 px-10 pb-6">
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
