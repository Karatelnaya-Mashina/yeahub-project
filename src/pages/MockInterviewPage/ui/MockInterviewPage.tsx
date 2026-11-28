import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import {
	useGetSpecializationsQuery,
	useGetSkillsQuery,
} from '@/entities/questions';

import { useFiltersQuiz } from '@/entities/quiz/model/useFiltersQuiz';
import { startNewQuizSession } from '@/features/quiz/quizSlice';
import { useArrayToggle } from '@/shared/lib/hooks/useArrayToggle';

import MockInterviewPageSkeleton from './MockInterviewPageSkeleton/MockInterviewPageSkeleton';
import FilterButtons from './FilterButtons/FilterButtons';
import ErrorState from '@/shared/ui/ErrorState/ErrorState';

import Icon from '@/shared/ui/Icon';
import styles from './MockInterviewPage.module.scss';
import type { QuizMode } from '@/entities/quiz/model/quizApi.types';

const COMPLEXITY_ITEMS = [
	{ id: '1-3', title: '1-3' },
	{ id: '4-6', title: '4-6' },
	{ id: '7-8', title: '7-8' },
	{ id: '9-10', title: '9-10' },
];

const MODE_ITEMS: { id: string; title: string }[] = [
	{ id: 'Повторение', title: 'Повторение' },
	{ id: 'Только новые', title: 'Только новые' },
	{ id: 'Случайные', title: 'Случайные' },
];

const MockInterviewPage = () => {
	const { filters, updateFiltersQuiz } = useFiltersQuiz();
	const location = useLocation();
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const {
		data: specs,
		isLoading: specsLoad,
		error: specsError,
		refetch: refetchSpecs,
	} = useGetSpecializationsQuery();

	const {
		data: skills,
		isLoading: skillsLoad,
		error: skillsError,
		refetch: refetchSkills,
	} = useGetSkillsQuery();

	// Мультивыбор — остаётся
	const toggleSpecialization = useArrayToggle<number>(
		filters.specializationId,
		newSpec => updateFiltersQuiz({ specializationId: newSpec }),
	);
	const toggleSkills = useArrayToggle<number>(filters.skills, newSkills =>
		updateFiltersQuiz({ skills: newSkills }),
	);

	// Одиночный выбор сложности
	const handleComplexityChange = useCallback(
		(id: string) => {
			// повторный клик по выбранному — сброс (опционально)
			updateFiltersQuiz({
				complexity: filters.complexity === id ? '' : id,
			});
		},
		[filters.complexity, updateFiltersQuiz],
	);

	// Одиночный выбор режима (уже был)
	const handleModeChange = useCallback(
		(newStatus: string) => {
			updateFiltersQuiz({ mode: newStatus as QuizMode });
		},
		[updateFiltersQuiz],
	);

	const handleLimit = useCallback(
		(value: number) => {
			const nextValue = Number(filters.limit) + value;
			if (nextValue < 1 || nextValue > 30) return;
			updateFiltersQuiz({ limit: nextValue });
		},
		[filters.limit, updateFiltersQuiz],
	);

	const handleStartQuiz = useCallback(() => {
		const sessionId = crypto.randomUUID();

		dispatch(
			startNewQuizSession({
				sessionId,
				filters: { ...filters },
			}),
		);

		navigate(`/mock-interview/quiz/${sessionId}${location.search}`);
	}, [dispatch, filters, navigate, location.search]);

	if (specsLoad || skillsLoad) return <MockInterviewPageSkeleton />;

	if (specsError || skillsError) {
		return (
			<ErrorState
				title='Не удалось загрузить данные для собеседования'
				error={specsError || skillsError}
				onRetry={() => {
					refetchSpecs();
					refetchSkills();
				}}
			/>
		);
	}

	return (
		<div className={styles.simulator}>
			<h2 className={styles.simulator_header}>Собеседование</h2>
			<div className={styles.simulator_split}>
				<div className={styles.quizFilter}>
					<FilterButtons
						title='Выбор специализации'
						items={specs?.data}
						selectedIds={
							Array.isArray(filters.specializationId)
								? filters.specializationId
								: []
						}
						onToggle={toggleSpecialization}
					/>
					<FilterButtons
						title='Категории вопросов'
						items={skills?.data}
						selectedIds={Array.isArray(filters.skills) ? filters.skills : []}
						onToggle={toggleSkills}
					/>
				</div>
				<div className={styles.category}>
					<FilterButtons
						title='Уровень сложности'
						items={COMPLEXITY_ITEMS}
						selectedId={filters.complexity}
						onToggle={handleComplexityChange}
					/>
					<FilterButtons
						title='Выберите режим'
						items={MODE_ITEMS}
						selectedId={filters.mode}
						onToggle={handleModeChange}
					/>
					<div className={styles.numberQuestions}>
						<h4 className={styles.numberQuestions_title}>
							Количество вопросов
						</h4>
						<div className={styles.numberQuestions_wrapper}>
							<button
								onClick={() => handleLimit(-1)}
								className={styles.numberQuestions_btn}
							>
								<Icon name='minus' />
							</button>
							<div className={styles.numberQuestions_number}>
								{filters.limit}
							</div>
							<button
								onClick={() => handleLimit(1)}
								className={styles.numberQuestions_btn}
							>
								<Icon name='plus' />
							</button>
						</div>
					</div>
				</div>
			</div>
			<div className={styles.start}>
				<button
					type='button'
					onClick={handleStartQuiz}
					className={styles.start_link}
				>
					<p>Начать</p>
					<Icon name='nextArrow' />
				</button>
			</div>
		</div>
	);
};

export default MockInterviewPage;
