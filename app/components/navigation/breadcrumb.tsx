import Link from "next/link";
import styles from "./breadcrumb.module.css";
export default function Breadcrumb() {
	return (
		<nav aria-label="breadcrumb" className={styles.breadcrumb}>
			<ol className={`${styles.breadcrumbList} listless`}>
				<li className={styles.breadcrumbItem}>
					<Link href="/" className={styles.breadcrumbHomeLink}>
						<span className="sr-only"></span>
					</Link>
				</li>
				<li className={styles.breadcrumbItem}>
					<Link href="/level-1" className={styles.breadcrumbLink}>
						Level One
					</Link>
				</li>
				<li className={styles.breadcrumbItem}>
					<Link href="/level-1/level-2" className={styles.breadcrumbLink}>
						Level Two
					</Link>
				</li>
				<li className={styles.breadcrumbItem}>
					<span aria-current="page" className={styles.breadcrumbCurrent}>
						Current Page
					</span>
				</li>
			</ol>
		</nav>
	);
}
