import type { CollectionInfoProps } from '../../model/CollectionDetailProps';

import Icon from '@/shared/ui/Icon';
import styles from './CollectionInfo.module.scss';

export const CollectionInfo = ({
	specializations,
	companyTitle,
	companyImage,
	questionsCount,
	keywords,
	authorName = 'Дмитрий Мусиенко',
}: CollectionInfoProps) => {
	return (
		<div className={styles.info}>
			<div className={styles.section}>
				<p className={styles.label}>Специализация</p>
				<div className={styles.tags}>
					{specializations.map(spec => (
						<span key={spec.id} className={styles.tag}>
							{spec.title}
						</span>
					))}
				</div>
			</div>

			<div className={styles.section}>
				<p className={styles.label}>Доступ</p>
				<div className={styles.tags}>
					<span className={styles.tag}>Для всех</span>
				</div>
			</div>

			<div className={styles.section}>
				<p className={styles.label}>Компания</p>
				<div className={styles.company}>
					<img src={companyImage} alt={companyTitle} width={32} height={32} />
					<span>{companyTitle}</span>
				</div>
			</div>

			<div className={styles.section}>
				<p className={styles.label}>
					Автор: <span className={styles.purpleText}>{authorName}</span>
				</p>
			</div>

			<div className={styles.section}>
				<p className={styles.label}>Количество вопросов</p>
				<div className={styles.countBox}>{questionsCount}</div>
			</div>

			<div className={styles.info__keywords}>
				<p>Ключевые слова</p>
				<div className={styles.info__keywords_keyword}>
					{keywords.map((keyword, index) => (
						<span key={index}>#{keyword} </span>
					))}
				</div>
			</div>

			<div className={styles.section}>
				<p className={styles.label}>
					Автор: <span className={styles.purpleText}>{authorName}</span>
				</p>
			</div>

			<div className={styles.telegramBtn}>
				<Icon name='telegramPurple' />
				<span>Подпишись на Python Developer в Telegram</span>
			</div>
		</div>
	);
};
