// import SecondaryNavItem from "./secondaryNavItem";
import NavLink from "./navLink";
import styles from "./navSecondary.module.css";
import { accountLinks } from "@/app/data/navigation";

export default function SecondaryNav() {
	return (
		<nav className={styles.accountNav}>
			<ul className={`${styles.accountNav_list} listless navList`}>
				<li key={accountLinks[0].id} className="navItem">
					<NavLink href={accountLinks[0].href} text={accountLinks[0].name} aria={accountLinks[0].name} />
				</li>
				<li key={accountLinks[1].id} className={`navItem ${styles.lowlight}`}>
					<NavLink href={accountLinks[1].href} text={accountLinks[1].name} aria={accountLinks[1].name} />
				</li>
			</ul>
		</nav>
	);
}
