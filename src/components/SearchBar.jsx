
function SearchBar({ city, onCityChange, onSearch, loading }) {

    const handleSubmit = (event) => {
        event.preventDefault();

        if (city.trim() !== "") {
            onSearch();
        }
    };

    return (
        <form className="search-form" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Enter a city..."
                value={city}
                onChange={(event) => onCityChange(event.target.value)}
            />

            <button type="submit" disabled={loading}>
                {loading ? "Searching..." : "Search"}
            </button>

        </form>
    );
}

export default SearchBar;
