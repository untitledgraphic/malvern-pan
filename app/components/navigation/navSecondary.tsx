// import SecondaryNavItem from "./secondaryNavItem";
import NavLink from "./navLink";
import styles from "./navSecondary.module.css";
import { secondaryLinks } from "@/app/data/navigation";

export default function SecondaryNav() {
	return (
		<nav>
			<ul className={`${styles.secondaryNav} listless navList`}>
				{secondaryLinks &&
					secondaryLinks.map((link) => {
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
