import styles from './CollectionListSkeleton.module.scss';

export default function CollectionListSkeleton() {
	return (
		<div className={styles.collections_list}>
			<div className={styles.collections}>
				<h1 className={styles.collections_title}>Коллекции</h1>

				<div className={styles.cards_wrapper}>
					{[1, 2, 3].map(item => (
						<div key={item} className={styles.card}>
							<div className={styles.card_img}></div>
							<div className={styles.card_info}>
								<div className={styles.card_tags}>
									<div className={styles.tag}></div>
									<div className={styles.tag}></div>
									<div className={styles.tag}></div>
								</div>
								<div className={styles.card_title}></div>
								<div className={styles.card_title_short}></div>
								<div className={styles.card_meta}>
									<div className={styles.meta_item}></div>
									<div className={styles.meta_item}></div>
								</div>
								<div className={styles.card_specs}>
									<div className={styles.spec}></div>
									<div className={styles.spec}></div>
								</div>
							</div>
						</div>
					))}
				</div>

				<div className={styles.pagination}>
					{[1, 2, 3, 4, 5].map(item => (
						<div key={item} className={styles.pagination_item}></div>
					))}
				</div>
			</div>

			<div className={styles.filter}>
				<div className={styles.search}></div>

				<div className={styles.filter_group}>
					<div className={styles.filter_title}></div>
					<div className={styles.filter_buttons}>
						<div className={styles.filter_btn}></div>
						<div className={styles.filter_btn_wide}></div>
						<div className={styles.filter_btn_wide}></div>
					</div>
				</div>

				<div className={styles.filter_group}>
					<div className={styles.filter_title}></div>
					<div className={styles.filter_buttons}>
						<div className={styles.filter_btn_wide}></div>
						<div className={styles.filter_btn}></div>
					</div>
				</div>
			</div>
		</div>
	);
}
