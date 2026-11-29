import Image from "next/image";
import styles from "./logo.module.css";

export default function Logo() {
	return (
		<a href="./" className={styles.logo}>
			<Image src="/logos/malvern.svg" alt="Malvern Panalytical logo" width="248" height="82" loading="eager" />
		</a>
	);
}
