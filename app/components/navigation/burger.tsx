import styles from "./burger.module.css";

export default function Burger() {
	return (
		<button className={styles.burger}>
			<span className={styles.bar}></span>
			<span className={styles.bar}></span>
			<span className={styles.bar}></span>
			<span className={styles.bar}></span>
		</button>
	);
}
