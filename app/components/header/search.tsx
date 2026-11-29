import styles from "./search.module.css";

export default function Search() {
    return (
		<form className={styles.search} role="search">
			<input type="search" id="site-search" name="q" className={styles.searchField} aria-label="Search the site" placeholder="Search" />

			<button className={`${styles.searchBtn} cleanBtn`} aria-label="">
				<span className="sr-only">Search</span>
				<svg aria-hidden="true" focusable="false" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
					<circle cx="11" cy="11" r="7" />
					<path d="m20 20-4-4" />
				</svg>
			</button>
		</form>
	);
}