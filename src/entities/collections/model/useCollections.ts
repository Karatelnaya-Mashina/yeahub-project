import { useMemo } from 'react';
import { useGetCollectionsQuery } from '../api/collectionsApi';
import { useFiltersCollections } from './useFiltersCollections';

export const useCollections = () => {
	const { filters, updateFilters } = useFiltersCollections();

	const {
		data: collectionsData,
		isLoading,
		error,
		refetch,
	} = useGetCollectionsQuery(filters);

	const collections = useMemo(
		() => collectionsData?.data || [],
		[collectionsData],
	);

	return {
		collections,
		total: collectionsData?.total || 0,
		isLoading,
		error,
		refetch,
		filters,
		updateFilters,
	};
};
