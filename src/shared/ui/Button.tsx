import { ButtonHTMLAttributes } from 'react'

const variants = {
	primary: 'bg-brand-200 text-white hover:bg-brand-100',
	secondary:
		'border-2 border-grey-200 bg-white text-grey-400 hover:border-grey-400'
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: keyof typeof variants
}

/** Кнопка в двух вариантах. Ширина задаётся снаружи через `className`. */
export const Button = ({
	variant = 'primary',
	className = '',
	type = 'button',
	...props
}: ButtonProps) => (
	<button
		type={type}
		className={`h-16 cursor-pointer rounded-2xl font-semibold transition-colors ${variants[variant]} ${className}`}
		{...props}
	/>
)
