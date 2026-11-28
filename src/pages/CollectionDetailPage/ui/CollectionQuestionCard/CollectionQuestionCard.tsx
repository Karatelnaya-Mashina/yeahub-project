import { useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '@/shared/ui/Icon';
import styles from './CollectionQuestionCard.module.scss';

interface CollectionQuestionCardProps {
	question: {
		id: number;
		title: string;
		description?: string;
		rate?: number;
		complexity?: number;
	};
}

export const CollectionQuestionCard = ({
	question,
}: CollectionQuestionCardProps) => {
	const [isOpen, setIsOpen] = useState(false);

	const toggleOpen = () => setIsOpen(prev => !prev);

	return (
		<div className={`${styles.card} ${isOpen ? styles.card_expanded : ''}`}>
			<button className={styles.question} onClick={toggleOpen} type='button'>
				<span className={styles.titleQuestions}>{question.title}</span>
				<div
					className={`${styles.arrowWrapper} ${isOpen ? styles.rotated : ''}`}
				>
					<Icon name='arrowDown' />
				</div>
			</button>

			<div
				className={`${styles.answerContainer} ${isOpen ? styles.expanded : ''}`}
			>
				<div className={styles.infoBlock}>
					<ul className={styles.infoList}>
						<li className={styles.rating}>
							<p>
								Рейтинг: <span>{question.rate || 0}</span>
							</p>
						</li>
						<li className={styles.complexity}>
							<p>
								Сложность: <span>{question.complexity || 0}</span>
							</p>
						</li>
					</ul>
					<button className={styles.additionalFunction_btn} type='button'>
						<Icon name='btnAdditionalFunction' />
					</button>
				</div>

				<p className={styles.description}>
					{question.description || 'Описание вопроса...'}
				</p>

				<div className={styles.detail}>
					<Link to={`/questions/${question.id}`}>Подробнее</Link>
				</div>
			</div>
		</div>
	);
};
