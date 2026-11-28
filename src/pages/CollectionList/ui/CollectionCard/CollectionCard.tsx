import { useNavigate } from 'react-router';

import type { Collection } from '@/entities/collections';
import Icon from '@/shared/ui/Icon';
import styles from './CollectionCard.module.scss';

export default function CollectionCard({
	collection,
}: {
	collection: Collection;
}) {
	const navigate = useNavigate();

	return (
		<div
			className={styles.collection}
			onClick={() => navigate(`/collection/${collection.id}`)}
		>
			<div className={styles.img}>
				<Icon name='collection' />
			</div>
			<div className={styles.info}>
				<div className={styles.info_skills}>
					<p>Fronted</p>
					<p>Fronted</p>
					<p>Fronted</p>
				</div>
				<h3 className={styles.info_title}>{collection.title}</h3>
				<div className={styles.info_contents}>
					<div className={styles.info_content}>
						<Icon name='star' />
						<p>Для участников</p>
					</div>
					<div className={styles.info_content}>
						<Icon name='questionMark' />
						<p>30 вопросов</p>
					</div>
				</div>
				<div className={styles.info_specializations}>
					{collection?.specializations?.map(spec => (
						<div key={spec.id} className={styles.info_specialization}>
							{spec.title}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
