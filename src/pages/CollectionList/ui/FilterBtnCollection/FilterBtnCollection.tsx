import { useCallback, useMemo, useState } from 'react';
import Icon from '@/shared/ui/Icon';
import styles from './FilterBtnCollection.module.scss';
import type {
	BaseFilterBtn,
	FilterBtnCollectionProps,
} from '../../model/FilterBtnCollection.types';

const FilterBtnCollection = <T extends BaseFilterBtn>({
	title,
	items,
	selectedId,
	onToggle,
}: FilterBtnCollectionProps<T>) => {
	const [isExpanded, setIsExpanded] = useState(false);
	const initialVisibleCount = 5;

	const visibleElements = useMemo(() => {
		const firstElements = Array.isArray(items) ? items : [];
		return isExpanded
			? firstElements
			: firstElements.slice(0, initialVisibleCount);
	}, [items, isExpanded]);

	const isActive = useCallback(
		(id: T['id']) => selectedId === id,
		[selectedId],
	);

	const handleClick = useCallback(
		(id: T['id']) => {
			onToggle?.(id);
		},
		[onToggle],
	);

	const hiddenElements =
		Array.isArray(items) && items.length > initialVisibleCount;

	return (
		<div className={styles.filter}>
			<div className={styles.filter_header}>
				<h4 className={styles.filter_title}>{title}</h4>
			</div>

			<div className={styles.filter_list}>
				{visibleElements.map(item => (
					<button
						key={item.id}
						className={`${styles.filter_item} ${isActive(item.id) ? styles.active : ''}`}
						onClick={() => handleClick(item.id)}
					>
						{item.title === 'Для участников' && (
							<Icon name='star' className={styles.btn_icon} />
						)}
						{item.title}
					</button>
				))}
			</div>
			{hiddenElements && (
				<button
					className={styles.filter_showBtn}
					onClick={() => setIsExpanded(prev => !prev)}
				>
					{isExpanded ? 'Скрыть' : 'Посмотреть все'}
				</button>
			)}
		</div>
	);
};

export default FilterBtnCollection;
