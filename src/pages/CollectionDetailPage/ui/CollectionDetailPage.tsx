import { useParams } from 'react-router-dom';
import { useState } from 'react';

import { useGetCollectionIdQuery } from '@/entities/collections/api/collectionDetailApi';
import { CollectionHeader } from './CollectionHeader/CollectionHeader';
import { CollectionQuestionsList } from './CollectionQuestionsList/CollectionQuestionsList ';
import { CollectionInfo } from './CollectionInfo/CollectionInfo';
import { CollectionContacts } from './CollectionContacts/CollectionContacts';
import { CollectionDetailSkeleton } from './CollectionDetailSkeleton/CollectionDetailSkeleton';

import styles from './CollectionDetailPage.module.scss';

const CollectionDetailPage = () => {
	const { id } = useParams();
	const { data, isLoading, error } = useGetCollectionIdQuery(id);
	const [questionsTotal, setQuestionsTotal] = useState<number>(0);

	if (isLoading) return <CollectionDetailSkeleton />;
	if (error || !data)
		return <div className={styles.error}>Ошибка загрузки коллекции</div>;

	const companyTitle = data.company?.title ?? 'Компания не указана';
	const companyDescription =
		data.company?.description ?? 'Описание отсутствует';
	const companyImage = data.company?.imageSrc ?? '';

	const specializations = data.specializations ?? [];
	const keywords = data.keywords ?? [];
	const primarySpecializationId = specializations[0]?.id;

	return (
		<div className={styles.page}>
			<main className={styles.main}>
				<div className={styles.leftColumn}>
					<CollectionHeader
						title={
							data.company
								? `Собеседование на Middle+ Frontend Разработчика в ${companyTitle}`
								: 'Собеседование на Middle+ Frontend Разработчика'
						}
						description={companyDescription}
					/>

					{primarySpecializationId && (
						<CollectionQuestionsList
							specializationId={primarySpecializationId}
							onTotalChange={setQuestionsTotal}
						/>
					)}
				</div>

				<div className={styles.rightColumn}>
					<CollectionInfo
						specializations={specializations}
						companyTitle={companyTitle}
						companyImage={companyImage}
						questionsCount={questionsTotal}
						keywords={keywords}
					/>
					<CollectionContacts />
				</div>
			</main>
		</div>
	);
};

export default CollectionDetailPage;
