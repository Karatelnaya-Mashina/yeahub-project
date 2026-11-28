import { useCallback } from 'react';

import { useCollections } from '@/entities/collections';
import { useGetSpecializationsQuery } from '@/entities/questions';

import CollectionListSkeleton from './CollectionListSkeleton/CollectionsListSkeleton';
import CollectionCard from './CollectionCard/CollectionCard';
import FilterBtnCollection from './FilterBtnCollection/FilterBtnCollection';
import ErrorState from '@/shared/ui/ErrorState/ErrorState';
import Pagination from '@/shared/ui/Pagination/Pagination';
import SearchInput from '@/shared/ui/SearchInput/SearchInput';

import styles from './CollectionList.module.scss';
import type { ErrorInterface } from '@/shared/ui/ErrorState/ErrorState.types';

const ACCESS = [
	{ id: 'Для участников', title: 'Для участников' },
	{ id: 'Для всех', title: 'Для всех' },
];

export default function CollectionList() {
	const {
		collections,
		total,
		isLoading,
		error,
		refetch,
		filters,
		updateFilters,
	} = useCollections();

	const {
		data: specs,
		isLoading: specsLoad,
		error: specsError,
		refetch: refetchSpecs,
	} = useGetSpecializationsQuery();

	const handlePageChange = useCallback(
		(page: number) => {
			updateFilters({ page });
			window.scrollTo({ top: 0, behavior: 'smooth' });
		},
		[updateFilters],
	);

	const handleAccessChange = useCallback(
		(id: string) => {
			updateFilters({ access: filters.access === id ? '' : id });
		},
		[filters.access, updateFilters],
	);

	const handleSpecializationChange = useCallback(
		(id: string | number) => {
			const numericId = Number(id);
			const isSelected = filters.specializationId.includes(numericId);
			updateFilters({
				specializationId: isSelected ? [] : [numericId],
			});
		},
		[filters.specializationId, updateFilters],
	);

	if (isLoading || specsLoad) return <CollectionListSkeleton />;

	if (error || specsError) {
		return (
			<ErrorState
				title='Не удалось загрузить коллекции'
				error={((error || specsError) as ErrorInterface) || undefined}
				onRetry={() => {
					refetch();
					refetchSpecs();
				}}
			/>
		);
	}

	return (
		<div className={styles.collections_list}>
			<div className={styles.collections}>
				<h1 className={styles.collections_title}>Коллекции</h1>

				<div className={styles.cards_wrapper}>
					{collections.length > 0 ? (
						collections.map(collection => (
							<CollectionCard key={collection.id} collection={collection} />
						))
					) : (
						<p className={styles.empty}>Ничего не найдено</p>
					)}
				</div>

				{total > 10 && (
					<div className={styles.pagination_wrapper}>
						<Pagination
							total={total}
							currentPage={filters.page}
							onPageChange={handlePageChange}
						/>
					</div>
				)}
			</div>

			<div className={styles.filter}>
				<SearchInput onSearch={value => updateFilters({ title: value })} />

				<FilterBtnCollection
					title='Специализация'
					items={specs?.data}
					selectedId={filters.specializationId[0]}
					onToggle={handleSpecializationChange}
				/>

				<FilterBtnCollection
					title='Доступ'
					items={ACCESS}
					selectedId={filters.access}
					onToggle={handleAccessChange}
				/>
			</div>
		</div>
	);
}
