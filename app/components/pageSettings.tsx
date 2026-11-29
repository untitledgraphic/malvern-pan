"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./pageSettings.module.css";
import Dropdown from "./dropdown";
import Products from "../data/products.json";
import OpenClose from "./openClose";

type PageSettingsProps = {
	display: "products" | "categories" | "technologies" | "measurementTypes";
	sort: "alphabetical" | "popularity";
	filters: {
		category: string[];
		technology: string[];
	};
};

function getOptions(field: "categories" | "technologies") {
	const titles = new Set<string>();

	Products.products.forEach((product) => {
		product[field]?.forEach((item) => titles.add(item.title));
	});

	return Array.from(titles)
		.sort((a, b) => a.localeCompare(b))
		.map((title) => ({ value: title, label: title }));
}

export default function PageSettings({ display, sort, filters }: PageSettingsProps) {
	const categoryOptions = getOptions("categories");
	const technologyOptions = getOptions("technologies");
	const router = useRouter();
	const searchParams = useSearchParams();
	const [isSettingsOpen, setIsSettingsOpen] = useState(false);

	function updateFilter(name: string, value: string, checked: boolean) {
		if (name !== "category" && name !== "technology") return;

		const params = new URLSearchParams(searchParams.toString());
		const values = params.getAll(name);
		const nextValues = checked
			? [...values, value]
			: values.filter((item) => item !== value);

		params.delete(name);
		nextValues.forEach((item) => params.append(name, item));
		router.replace(params.size > 0 ? `/?${params.toString()}` : "/", { scroll: false });
	}

	function updateDisplay(value: "products" | "categories" | "technologies" | "measurementTypes") {
		const params = new URLSearchParams(searchParams.toString());
		params.delete("display");
		if (value === "products") {
			params.delete("category");
			params.delete("technology");
		}
		if (value !== "products") params.set("display", value);
		router.replace(params.size > 0 ? `/?${params.toString()}` : "/", { scroll: false });
	}

	function handleDisplayChange(_name: string, value: string) {
		if (
			value === "products" ||
			value === "categories" ||
			value === "technologies" ||
			value === "measurementTypes"
		) {
			updateDisplay(value);
		}
	}

	function updateSort(value: "alphabetical" | "popularity") {
		const params = new URLSearchParams(searchParams.toString());
		params.set("sort", value);
		router.replace(`/?${params.toString()}`, { scroll: false });
	}

    return (
        <div className={styles.pageSettings}>
            <button
                type="button"
                className={styles.optionsToggle}
                aria-expanded={isSettingsOpen}
                aria-controls="page-settings-options"
                onClick={() => setIsSettingsOpen((open) => !open)}
            >
                <span>View Filters</span>
                <OpenClose state={isSettingsOpen} colour="dark" />
            </button>
            <div
                id="page-settings-options"
                className={`${styles.optionsContent} ${isSettingsOpen ? styles.optionsContentOpen : ""}`}
            >
			<div className={styles.optionsGroup}>
				<div className={styles.optionsTitle}>Display</div>
				<Dropdown
					label="Display"
					name="display"
					mode="radio"
					options={[
						{ value: "products", label: "Products" },
						{ value: "categories", label: "Categories" },
						{ value: "technologies", label: "Technologies" },
						{ value: "measurementTypes", label: "Measurement types" },
					]}
					values={[display]}
					onChange={handleDisplayChange}
				/>
			</div>

			<div className={styles.optionsGroup}>
				<div className={styles.optionsTitle}>Filter</div>
				<div className={styles.options}>
					<Dropdown label="Category" name="category" options={categoryOptions} values={filters.category} onChange={updateFilter} />
				</div>
				<div className={styles.options}>
					<Dropdown label="Technology" name="technology" options={technologyOptions} values={filters.technology} onChange={updateFilter} />
				</div>
			</div>

			<div className={styles.optionsGroup}>
				<div className={styles.optionsTitle}>Sort</div>
				<div className={styles.sortOptions}>
					{[
						["alphabetical", "A>Z"],
						["popularity", "Popular"],
					].map(([value, label]) => (
						<>
							<input id={value} className={styles.radioSwitch} type="radio" name="sort" value={value} checked={sort === value} role="switch" aria-checked onChange={() => updateSort(value as "alphabetical" | "popularity")} />
							<label key={value} htmlFor={value} className={styles.radioOption}>
								{label}
							</label>
						</>
					))}
				</div>
			</div>
            </div>
		</div>
	);
}
