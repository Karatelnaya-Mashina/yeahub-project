export interface BaseFilterBtn {
	id: number | string;
	title: string;
}

export interface FilterBtnCollectionProps<T extends BaseFilterBtn> {
	title?: string;
	items?: T[];
	selectedId?: T['id'];
	onToggle?: (id: T['id']) => void;
}
