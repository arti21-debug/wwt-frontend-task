import { InputHTMLAttributes } from 'react'

import CheckIcon from '@/shared/assets/icons/check.svg'

interface CheckboxProps
	extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> {
	label: string
}

/** Чекбокс с подписью. Хранит отметку сам, как обычное поле формы. */
export const Checkbox = ({ label, ...props }: CheckboxProps) => (
	<label className="flex w-fit cursor-pointer items-center gap-4">
		<span className="relative size-6 shrink-0">
			<input
				type="checkbox"
				className="peer m-0.5 block size-5 cursor-pointer appearance-none rounded-[3px] border-2 border-grey-500"
				{...props}
			/>
			<CheckIcon
				aria-hidden
				className="pointer-events-none invisible absolute inset-0 peer-checked:visible"
			/>
		</span>
		{label}
	</label>
)
