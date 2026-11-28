import styles from './CollectionDetailSkeleton .module.scss';

export const CollectionDetailSkeleton = () => {
	return (
		<div className={styles.page}>
			<main className={styles.main}>
				<div className={styles.leftColumn}>
					<div className={styles.headerBlock}>
						<div className={styles.iconSkeleton}></div>
						<div className={styles.textSkeleton}>
							<div className={styles.lineTitle}></div>
							<div className={styles.lineDesc}></div>
							<div className={styles.lineDescShort}></div>
						</div>
					</div>
					<div className={styles.listBlock}>
						<div className={styles.lineTitle}></div>
						{[1, 2, 3, 4].map(i => (
							<div key={i} className={styles.cardSkeleton}></div>
						))}
					</div>
				</div>
				<div className={styles.rightColumn}>
					<div className={styles.sidebarSkeleton}></div>
					<div className={styles.contactsSkeleton}></div>
				</div>
			</main>
		</div>
	);
};
