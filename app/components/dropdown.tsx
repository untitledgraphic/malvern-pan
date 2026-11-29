"use client";

import styles from "./dropdown.module.css";
import OpenClose from "./openClose";

type DropdownOption = {
	value: string;
	label: string;
};

type DropdownProps = {
	label: string;
	name: string;
	options: DropdownOption[];
	values: string[];
	onChange: (name: string, value: string, checked: boolean) => void;
	mode?: "checkbox" | "radio";
};

export default function Dropdown({
	label,
	name,
	options,
	values,
	onChange,
	mode = "checkbox",
}: DropdownProps) {
	const selectedLabel =
		mode === "radio"
			? options.find((option) => option.value === values[0])?.label ?? label
			: label;

	return (
		<details className={styles.dropdown}>
			<summary className={styles.summary}>
				<span>{selectedLabel}</span>
                <OpenClose state={false} colour="dark" />
			</summary>
			<div className={styles.options}>
				{options.map((option) => (
					<label key={option.value} className={styles.option}>
						<input
							type={mode}
							name={name}
							value={option.value}
							checked={values.includes(option.value)}
							onChange={(event) => onChange(name, option.value, event.target.checked)}
						/>
						<span>{option.label}</span>
					</label>
				))}
			</div>
		</details>
	);
}
