import type { Specialization } from '@/entities/questions';

export interface Collection {
	id?: number | string;
	title?: string;
	description?: string;
	imageSrc?: string;
	company?: {
		id: number;
		title: string;
		description: string;
		imageSrc?: string;
		legalName: string;
	};
	keywords?: [string];
	questionsCount?: number;
	slug?: string;
	specializations?: Specialization[];
}

export interface CollectionsResponse {
	data: Collection[];
	limit: number;
	page: number;
	total: number;
}

export interface CollectionFilters {
	page?: number;
	limit?: number;
	title?: string;
	titleOrDescriptionSearch?: string;
	specializationId?: number[];
	specializations?: number[];
	access?: string;
}
