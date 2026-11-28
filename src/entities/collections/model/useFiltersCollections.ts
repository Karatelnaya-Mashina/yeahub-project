import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import type { CollectionFilters } from './collectionApi.types';

export const useFiltersCollections = () => {
	const [searchParams, setSearchParams] = useSearchParams();

	const filters = useMemo(() => {
		const spec = searchParams.get('specializationId');
		const title = searchParams.get('title');
		const access = searchParams.get('access');

		return {
			page: Number(searchParams.get('page')) || 1,
			limit: Number(searchParams.get('limit')) || 10,
			title: title ?? '',
			specializationId: spec ? spec.split(',').map(Number) : [],
			access: access ?? '',
		} satisfies CollectionFilters;
	}, [searchParams]);

	const updateFilters = useCallback(
		(partialFilters: Partial<CollectionFilters>) => {
			const params = new URLSearchParams(searchParams);

			if (!partialFilters.hasOwnProperty('page')) {
				params.set('page', '1');
			}

			Object.entries(partialFilters).forEach(([key, value]) => {
				if (value === '' || value === undefined || value === null) {
					params.delete(key);
				} else if (Array.isArray(value)) {
					if (value.length > 0) {
						params.set(key, value.join(','));
					} else {
						params.delete(key);
					}
				} else {
					params.set(key, String(value));
				}
			});

			setSearchParams(params, { replace: true });
		},
		[searchParams, setSearchParams],
	);

	return { filters, updateFilters };
};
