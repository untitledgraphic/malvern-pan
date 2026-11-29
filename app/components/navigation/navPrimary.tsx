// import SecondaryNavItem from "./secondaryNavItem";
import NavLink from "./navLink";
import styles from "./navPrimary.module.css";
import { primaryLinks } from "@/app/data/navigation";

export default function PrimaryNav() {
	return (
		<nav className={styles.primaryNav}>
			<ul className={`${styles.primaryNavList} listless navList`}>
				{primaryLinks &&
					primaryLinks.map((link) => {
						return (
							<li key={link.id} className={styles.navItem}>
								<NavLink href={link.href} text={link.name} aria={link.name} />
							</li>
						);
					})}
			</ul>
		</nav>
	);
}
