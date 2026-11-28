import type { Question } from '@/entities/questions';
import type { QuizAnswer } from '@/entities/quiz/model/quizApi.types';

export interface CardsQuizProps {
	question: Question;
	answers: QuizAnswer[];
}
