import type { Question } from '@/entities/questions';

export interface CollectionHeaderProps {
	title: string;
	description: string;
}

export interface CollectionQuestionsListProps {
	specializationId: number;
	onTotalChange?: (total: number) => void;
}

export interface CollectionInfoProps {
	specializations: { id: number; title: string }[];
	companyTitle: string;
	companyImage: string;
	questionsCount: number;
	keywords: string[];
	authorName?: string;
}

export interface CollectionQuestionCardProps {
	question: Question;
}
