import type { CollectionHeaderProps } from '../../model/CollectionDetailProps';
import Icon from '@/shared/ui/Icon';
import styles from './CollectionHeader.module.scss';

export const CollectionHeader = ({
	title,
	description,
}: CollectionHeaderProps) => {
	return (
		<div className={styles.header}>
			<div className={styles.header__icon}>
				<Icon name='collection' />
			</div>
			<div className={styles.header__content}>
				<h1 className={styles.title}>{title}</h1>
				<p className={styles.description}>{description}</p>
			</div>
		</div>
	);
};
