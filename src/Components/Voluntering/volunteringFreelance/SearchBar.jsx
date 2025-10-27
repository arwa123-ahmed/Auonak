// src/components/SearchBar.jsx
import React, { useState, useEffect, useRef } from "react";
import "./SearchBar.css"; // ملف CSS خارجي

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [filteredItems, setFilteredItems] = useState([]);
  const searchRef = useRef(null);

  const items = [
    // handle api
    "Apple iPhone 15",
    "Samsung Galaxy S24",
    "Google Pixel 8",
    "MacBook Pro M3",
    "Dell XPS 13",
    "iPad Air",
    "Surface Pro 9",
    "AirPods Pro",
    "Sony WH-1000XM5",
    "Nintendo Switch",
    "PlayStation 5",
    "Xbox Series X"
  ];

  useEffect(() => {
    if (searchTerm) {
      const filtered = items.filter(item =>
        item.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredItems(filtered);
      setIsOpen(filtered.length > 0);
    } else {
      setFilteredItems([]);
      setIsOpen(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleInputChange = (e) => setSearchTerm(e.target.value);
  const handleItemClick = (item) => {
    setSearchTerm(item);
    setIsOpen(false);
  };
  const handleInputFocus = () => {
    if (searchTerm && filteredItems.length > 0) setIsOpen(true);
  };
  const clearSearch = () => {
    setSearchTerm("");
    setIsOpen(false);
  };

  return (
    <div className="search-bar-container" ref={searchRef}>
      <input
        type="text"
        value={searchTerm}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        placeholder="Search for products..."
        className="search-input"
      />
      {searchTerm && (
        <button className="clear-btn" onClick={clearSearch}>
          ✕
        </button>
      )}

      {isOpen && (
        <div className="dropdown">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <div
                key={index}
                className="dropdown-item"
                onClick={() => handleItemClick(item)}
              >
                {item}
              </div>
            ))
          ) : (
            <div className="dropdown-item no-result">No results found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
