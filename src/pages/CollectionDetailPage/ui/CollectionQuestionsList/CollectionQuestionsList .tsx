import { useState, useCallback, useEffect } from 'react';
import { useGetQuestionsQuery } from '@/entities/questions/api/questionsApi';
import { CollectionQuestionCard } from '../CollectionQuestionCard/CollectionQuestionCard';
import Pagination from '@/shared/ui/Pagination/Pagination';
import styles from './CollectionQuestionsList.module.scss';

interface CollectionQuestionsListProps {
	specializationId: number;
	onTotalChange?: (total: number) => void;
}

export const CollectionQuestionsList = ({
	specializationId,
	onTotalChange,
}: CollectionQuestionsListProps) => {
	const [currentPage, setCurrentPage] = useState(1);
	const limit = 10;

	const { data, isLoading, error } = useGetQuestionsQuery({
		page: currentPage,
		limit,
		specializationId: [specializationId],
	});

	const total = data?.total || 0;

	useEffect(() => {
		if (onTotalChange) {
			onTotalChange(total);
		}
	}, [total, onTotalChange]);

	const handlePageChange = useCallback((page: number) => {
		setCurrentPage(page);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}, []);

	if (isLoading)
		return <div className={styles.loading}>Загрузка вопросов...</div>;
	if (error)
		return <div className={styles.error}>Ошибка загрузки вопросов</div>;

	const questions = data?.data || [];

	return (
		<div className={styles.container}>
			<h2 className={styles.title}>Вопросы</h2>

			<div className={styles.list}>
				{questions.map(question => (
					<CollectionQuestionCard key={question.id} question={question} />
				))}
			</div>

			{total > limit && (
				<div className={styles.paginationWrapper}>
					<Pagination
						total={total}
						currentPage={currentPage}
						onPageChange={handlePageChange}
					/>
				</div>
			)}
		</div>
	);
};
