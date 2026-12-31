import { useState } from "react";

const SearchBar = ({ onSearch }) => {
    const [searchText, setSearchText] = useState("");

    const handleChange = (e) => {
        const value = e.target.value;
        setSearchText(value);

        if (onSearch) {
            onSearch(value);
        }
    };

    const handleClear = () => {
        setSearchText("");

        if (onSearch) {
            onSearch("");
        }
    };

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search..."
                value={searchText}
                onChange={handleChange}
            />

            {searchText && (
                <button type="button" onClick={handleClear}>
                    Clear
                </button>
            )}
        </div>
    );
};

export default SearchBar;