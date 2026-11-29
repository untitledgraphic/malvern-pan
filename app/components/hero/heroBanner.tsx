import styles from "./heroBanner.module.css";
import Breadcrumb from "../navigation/breadcrumb";
import PageTitle from "./pageTitle";
import Summary from "./summary";

export default function HeroBanner() {
	return (
		<div className={styles.hero}>
			<div className={styles.heroImage}>
				<div className="container">
					<Breadcrumb/>
					<PageTitle/>
					<Summary/>
				</div>
			</div>
		</div>
	);
}
