import { baseApi } from '@/shared/api/baseApi';

export const detailApi = baseApi.injectEndpoints({
	endpoints: builder => ({
		getCollectionId: builder.query({
			query: id => {
				return { url: `/collections/${id}/public` };
			},
		}),
	}),
});

export const { useGetCollectionIdQuery } = detailApi;
