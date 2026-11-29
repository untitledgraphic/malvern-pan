"use client";

import { useState } from "react";

interface SelectProps {
	options: string[];
	label: string;
}

const SelectMenu = ({ options, label }: SelectProps) => {
	const [selected, setSelected] = useState(options[0]);

	return (
		<div className="styledSelect">
			<select value={selected} onChange={(e) => setSelected(e.target.value)} className="" name={label} aria-label={label}>
				{options.map((option, index) => (
					<option key={index} value={option}>
						{option}
					</option>
				))}
			</select>
		</div>
	);
};

export default SelectMenu;
