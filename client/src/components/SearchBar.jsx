import { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch }) {

  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(input);
  };

  return (
    <div className="search-wrapper">

      <form className="search-bar" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Search by brand, model, engine..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button type="submit">
          Search
        </button>

      </form>

    </div>
  );
}

export default SearchBar;
