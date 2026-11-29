import Link from "next/link";

interface NavLinkProps {
	href: string;
	text: string;
	aria: string;
	style?: string; 
}

export default function NavLink({ href, text, aria, style }: NavLinkProps) {

	const hasStyle = style;
	return (
		<Link href={href} aria-label={aria} className={`navLink ${hasStyle ? style : ""}`}>
			{text}
		</Link>
	);
}
