import type { Question } from '@/entities/questions';

export interface QuestionMainProps {
	question: Question;
	answer: string | undefined;
	onAnswer: (value: string) => void;
}
