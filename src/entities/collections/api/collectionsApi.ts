import { baseApi } from '@/shared/api/baseApi';
import type {
	CollectionFilters,
	CollectionsResponse,
} from '../model/collectionApi.types';

export const collectionsApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		getCollections: builder.query<CollectionsResponse, CollectionFilters>({
			query: params => {
				const queryParams: CollectionFilters = {
					page: params.page,
					limit: params.limit,
				};

				if (params.title?.trim()) {
					queryParams.titleOrDescriptionSearch = params.title.trim();
				}

				if (params.specializationId?.length) {
					queryParams.specializations = params.specializationId;
				}

				return {
					url: 'collections/public',
					params: queryParams,
				};
			},
		}),
	}),
});

export const { useGetCollectionsQuery } = collectionsApi;
