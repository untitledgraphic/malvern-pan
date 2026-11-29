import styles from "./productList.module.css";
import Products from "../../data/products.json";
// import Image from "next/image";
import Link from "next/link";

type ProductListProps = {
	display: "products" | "categories" | "technologies" | "measurementTypes";
	sort: "alphabetical" | "popularity";
	filters: {
		category: string[];
		technology: string[];
	};
};

export default async function ProductList({ display, sort, filters }: ProductListProps) {
	if (display !== "products") {
		const items =
			display === "categories"
				? Products.categories
				: display === "technologies"
					? Products.technologies
					: Products.measurementTypes;
		const relationField =
			display === "categories"
				? "categories"
				: display === "technologies"
					? "technologies"
					: "measTypes";
		const sortedItems = [...items].sort((a, b) => {
			if (sort === "alphabetical") return a.title.localeCompare(b.title);

			const countProducts = (id: string) =>
				Products.products.filter((product) =>
					product[relationField]?.some((item) => item.id === id),
				).length;
			return countProducts(b.id) - countProducts(a.id) || a.title.localeCompare(b.title);
		});

		return (
			<ul className={styles.productList}>
				{sortedItems.map((item) => (
					<li key={item.id}>
						<Link href={item.url} className={styles.productLink}>
							<div className={styles.productImage}>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src={item.image} alt={item.title} width="537" height="343" loading="lazy" />
							</div>
							<div className={styles.productDetails}>
								<h2 className={styles.productTitle}>{item.title}</h2>
								{item.strapline && <p className={styles.productSummary}>{item.strapline}</p>}
							</div>
						</Link>
					</li>
				))}
			</ul>
		);
	}

	const filteredProducts = Products.products.filter((product) => {
		const matchesCategory =
			filters.category.length === 0 ||
			filters.category.some((category) =>
				product.categories?.some((item) => item.title === category),
			);
		const matchesTechnology =
			filters.technology.length === 0 ||
			filters.technology.some((technology) =>
				product.technologies?.some((item) => item.title === technology),
			);

		return matchesCategory && matchesTechnology;
	});
	const sortedProducts = [...filteredProducts].sort((a, b) => {
		if (sort === "alphabetical") return a.title.localeCompare(b.title);

		const aOrder = Number(a.productOrderNumber);
		const bOrder = Number(b.productOrderNumber);
		const aHasOrder = a.productOrderNumber.trim() !== "" && Number.isFinite(aOrder);
		const bHasOrder = b.productOrderNumber.trim() !== "" && Number.isFinite(bOrder);

		if (aHasOrder && bHasOrder) return aOrder - bOrder;
		if (aHasOrder) return -1;
		if (bHasOrder) return 1;
		return 0;
	});

	return (
		<>
			{sortedProducts.length > 0 ? (
				<ul className={styles.productList}>
					{sortedProducts.map((product) => (
						<li key={product.productLinkingId}>
							<Link href={product.url} className={styles.productLink}>
								<div className={styles.productImage}>
									{/* eslint-disable-next-line @next/next/no-img-element */}
									<img src={product.image} alt={product.title} width="537" height="343" loading="lazy" />
									{product.promotions === true ? (
										<div className={styles.productFlag}>Popular</div>
									) : ""}
								</div>
								<div className={styles.productDetails}>
									<h2 className={styles.productTitle}>{product.title}</h2>
									<p className={styles.productSummary}>{product.strapline}</p>
								</div>
							</Link>
						</li>
					))}
				</ul>
			) : (
				<p>No products match the selected filters.</p>
			)}
		</>
	);
}
