import { useCallback } from 'react';
import usePagination from '@/shared/lib/hooks/usePagination';

import Icon from '@/shared/ui/Icon';

import styles from './Pagination.module.scss';
import type { PaginationProps } from '../../../pages/QuestionsListPage/model/Pagination.types';

const Pagination = ({
	total = 0,
	currentPage = 1,
	onPageChange,
}: PaginationProps) => {
	const { visiblePages, totalPages, hasPrev, hasNext } = usePagination(
		total,
		currentPage,
	);
	const handlePageChange = useCallback(
		(page: number) => {
			if (page >= 1 && page <= totalPages && page !== currentPage) {
				onPageChange(page);
			}
		},
		[totalPages, currentPage, onPageChange],
	);

	if (totalPages <= 1) {
		return null;
	}

	return (
		<div className={styles.pageList}>
			<button
				className={`${styles.btnArrow} ${!hasPrev ? styles.disabled : ''}`}
				onClick={() => handlePageChange(currentPage - 1)}
				disabled={!hasPrev}
				aria-label='Предыдущая страница'
			>
				<Icon name='prevArrow' />
			</button>

			{visiblePages.map((page, index) => (
				<button
					key={index}
					className={`${styles.btnPage} 
						${String(currentPage) === page ? styles.active : ''} 
						${page === '...' ? styles.disabledEllipsis : ''}`}
					onClick={() => handlePageChange(Number(page))}
					disabled={page === '...'}
				>
					{page}
				</button>
			))}

			<button
				className={`${styles.btnArrow} ${!hasNext ? styles.disabled : ''}`}
				onClick={() => handlePageChange(currentPage + 1)}
				disabled={!hasNext}
				aria-label='Следующая страница'
			>
				<Icon name='nextArrow' />
			</button>
		</div>
	);
};
export default Pagination;
