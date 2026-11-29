import Logo from "./logo";
import Burger from "../navigation/burger";
import PrimaryNav from "../navigation/navPrimary";
import styles from "./primaryHeader.module.css";
import Search from "./search";

export default function PrimaryHeader() {
    return (
		<div className="container">
			<div className={styles.primaryHeader}>
				<Logo />
				<Burger />
                <PrimaryNav />
                <Search/>
			</div>
		</div>
	);
}
