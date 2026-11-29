import Language from "../navigation/language";
import SecondaryNav from "../navigation/navSecondary";
import AccountNav from "../navigation/navAccount";
import styles from "./secondaryHeader.module.css";

export default function SecondaryHeader() {
	return (
		<div className={styles.secondaryHeader}>
			<div className="container">
				<Language />
				<SecondaryNav />
				<AccountNav />
			</div>
		</div>
	);
}
