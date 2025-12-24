import React, { useCallback } from "react";
import { Input } from "antd";
import { debounce } from "lodash";

interface SearchBoxProps {
	onSearch: (value: string) => void;
	placeholder?: string;
}

const SearchBox: React.FC<SearchBoxProps> = ({
	onSearch,
	placeholder = "Поиск...",
}) => {
	const handleSearch = (value: string) => {
		onSearch(value);
	};

	const debouncedSearch = useCallback(
		debounce((value: string) => {
			handleSearch(value);
		}, 300),
		[onSearch]
	);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		debouncedSearch(e.target.value);
	};

	return (
		<div style={{ padding: "8px" }}>
			<Input
				placeholder={placeholder}
				allowClear
				onChange={handleChange}
			/>
		</div>
	);
};

export default SearchBox;
