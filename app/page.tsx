import { Suspense } from "react";
import Header from "./components/header/header";
import HeroBanner from "./components/hero/heroBanner";
import PageSettings from "./components/pageSettings";
import ProductList from "./components/products/productList";

type SearchParams = Promise<{
	category?: string | string[];
	technology?: string | string[];
	display?: string | string[];
	sort?: string | string[];
}>;

function getFilterValues(value: string | string[] | undefined) {
	if (Array.isArray(value)) return value;
	return value ? [value] : [];
}

async function FilteredProductPage({ searchParams }: { searchParams: SearchParams }) {
	const params = await searchParams;
	const displayValue = getFilterValues(params.display)[0];
	const display =
		displayValue === "categories" ||
		displayValue === "technologies" ||
		displayValue === "measurementTypes"
			? displayValue
			: "products";
	const sortValue = getFilterValues(params.sort)[0];
	const sort = sortValue === "alphabetical" ? "alphabetical" : "popularity";
	const filters = {
		category: getFilterValues(params.category),
		technology: getFilterValues(params.technology),
	};

	return (
		<>
			<PageSettings display={display} sort={sort} filters={filters} />
			<ProductList display={display} sort={sort} filters={filters} />
		</>
	);
}

export default function PLP({ searchParams }: { searchParams: SearchParams }) {
	return (
		<>
			<Header />
			<HeroBanner />
			<main className="container">
				<Suspense fallback={<p>Loading filters...</p>}>
					<FilteredProductPage searchParams={searchParams} />
				</Suspense>
			</main>
		</>
	);
}
