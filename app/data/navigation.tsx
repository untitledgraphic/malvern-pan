interface Link {
	id: number;
	name: string;
	href: string;
}

interface Language {
	language: string[];
}

export const primaryLinks: Link[] = [
	{
		id: 1,
		name: "Products",
		href: "/about",
	},
	{
		id: 2,
		name: "Solutions",
		href: "/solutions/",
	},
    {
        id: 3,
        name: "Events",
        href: "/events"
    },
    {
        id: 4,
        name: "Resources", 
        href: "/resources"
    },
    {
        id: 5,
        name: "Services & Support",
        href: "/services"
    },
];

export const secondaryLinks: Link[] = [
	{
		id: 1,
		name: "About Us",
		href: "/about",
	},
    {
        id: 2,
        name: "Academy",
        href: "/academy/"
    },
    {
        id: 3,
        name: "Blog",
        href: "/blog"
    },
    {
        id: 4,
        name: "Careers",
        href: "/careers"
    },
    {
        id: 5,
        name: "Store",
        href: "/store"
    },
    {
        id: 6,
        name: "Contact Us",
        href: "/contact"
    },
];

export const accountLinks: Link[] = [
	{
		id: 1,
		name: "Login",
		href: "/login",
	},
	{
		id: 2,
		name: "Register",
		href: "/register/",
	},
];

export const language: Language[] = [
    {
        language: ["English", "French", "German", "Welsh"]
    }
]
