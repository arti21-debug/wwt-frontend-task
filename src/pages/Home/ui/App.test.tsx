import { QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, within } from '@testing-library/react'

import { queryClient } from '@/query'
import '@/shared/i18n'
import { useFilterStore } from '@/shared/store/useFilterStore'

import { App } from './App'

const CONFIRM_TITLE = 'Do you want to apply new filter'

const click = (name: string) =>
	fireEvent.click(screen.getByRole('button', { name }))

/** Открывает модалку и ждёт загрузки фильтров. */
const openFilter = async () => {
	click('Open filter')
	await screen.findByRole('group', { name: 'Meal options' })
}

/** Фильтры из JSON на главной. */
const getShownFilters = () =>
	JSON.parse(screen.getByText(/^\[/, { selector: 'pre' }).textContent ?? '')

const lunchFilter = {
	id: 'MEAL_OPTIONS',
	type: 'OPTION',
	optionsIds: ['lunch']
}

describe('App', () => {
	beforeEach(() => {
		useFilterStore.setState({ appliedFilters: [] })
		render(
			<QueryClientProvider client={queryClient}>
				<App />
			</QueryClientProvider>
		)
	})

	it('сохраняет выбор только после подтверждения', async () => {
		await openFilter()
		fireEvent.click(screen.getByLabelText('Lunch included'))
		click('Apply')
		expect(getShownFilters()).toEqual([])

		click('Apply new filter')
		expect(getShownFilters()).toEqual([lunchFilter])
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
	})

	it('отмечает сохранённые опции при повторном открытии', async () => {
		await openFilter()
		fireEvent.click(screen.getByLabelText('Lunch included'))
		click('Apply')
		click('Apply new filter')

		await openFilter()
		expect(screen.getByLabelText('Lunch included')).toBeChecked()
		expect(screen.getByLabelText('Dinner included')).not.toBeChecked()
	})

	it('оставляет прежний выбор после отмены', async () => {
		await openFilter()
		fireEvent.click(screen.getByLabelText('Lunch included'))
		click('Apply')
		click('Apply new filter')

		await openFilter()
		fireEvent.click(screen.getByLabelText('Gym'))
		click('Apply')
		click('Use old filter')

		expect(getShownFilters()).toEqual([lunchFilter])
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
	})

	it('возвращает к выбору, если закрыть диалог крестиком', async () => {
		await openFilter()
		fireEvent.click(screen.getByLabelText('Lunch included'))
		click('Apply')

		const confirmDialog = screen.getByRole('dialog', { name: CONFIRM_TITLE })
		fireEvent.click(
			within(confirmDialog).getByRole('button', { name: 'Close' })
		)

		expect(confirmDialog).not.toBeInTheDocument()
		expect(screen.getByLabelText('Lunch included')).toBeChecked()
		expect(getShownFilters()).toEqual([])
	})

	it('снимает все отметки, а сохраняет это только после подтверждения', async () => {
		await openFilter()
		fireEvent.click(screen.getByLabelText('Lunch included'))
		click('Apply')
		click('Apply new filter')

		await openFilter()
		fireEvent.click(screen.getByLabelText('Gym'))
		click('Clear all parameters')
		screen
			.getAllByRole('checkbox')
			.forEach(checkbox => expect(checkbox).not.toBeChecked())
		expect(getShownFilters()).toEqual([lunchFilter])

		click('Apply')
		click('Apply new filter')
		expect(getShownFilters()).toEqual([])
	})
})
