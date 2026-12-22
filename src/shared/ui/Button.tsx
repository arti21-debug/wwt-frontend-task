import { ButtonHTMLAttributes } from 'react'

/** Основная кнопка. Ширина задаётся снаружи через `className`. */
export const Button = ({
	className = '',
	type = 'button',
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => (
	<button
		type={type}
		className={`h-16 cursor-pointer rounded-2xl bg-brand-200 font-semibold text-white transition-colors hover:bg-brand-100 ${className}`}
		{...props}
	/>
)
