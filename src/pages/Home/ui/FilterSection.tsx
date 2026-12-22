import { FilterItem } from '@/shared/api/types/Filter'
import { Checkbox } from '@/shared/ui/Checkbox'

interface FilterSectionProps {
	filter: FilterItem
	/** id опций, отмеченных при открытии. */
	selectedIds: string[]
}

/** Секция модалки: название фильтра и его опции в колонках. */
export const FilterSection = ({ filter, selectedIds }: FilterSectionProps) => (
	<div className="border-b-2 border-grey-200 py-8">
		<fieldset>
			<legend className="mb-6 text-headline-md">{filter.name}</legend>
			<ul className="-mb-4 gap-x-8 md:columns-2 lg:columns-3">
				{filter.options.map(option => (
					<li
						key={option.id}
						className="break-inside-avoid pb-4"
					>
						<Checkbox
							name={filter.id}
							value={option.id}
							label={option.name}
							defaultChecked={selectedIds.includes(option.id)}
						/>
					</li>
				))}
			</ul>
		</fieldset>
	</div>
)
