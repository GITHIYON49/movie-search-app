import { useState, useRef, useEffect } from "react";

const CATEGORIES = [
  { label: "Popular", endpoint: "movie/popular" },
  { label: "Now Playing", endpoint: "movie/now_playing" },
  { label: "Top Rated", endpoint: "movie/top_rated" },
  { label: "Upcoming", endpoint: "movie/upcoming" },
];

function CategoryDropdown({ onSelectCategory, selectedCategory }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (category) => {
    onSelectCategory(category);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-lg transition-all duration-300 capitalize font-semibold"
      >
        {selectedCategory?.label || "Popular"}
        <span
          className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>

      {isOpen && (
        <ul className="absolute top-12 left-0 w-48 bg-emerald-950 border border-emerald-800 rounded-lg shadow-lg z-50 overflow-hidden">
          {CATEGORIES.map((category) => (
            <li
              key={category.endpoint}
              onClick={() => handleSelect(category)}
              className={`px-4 py-3 cursor-pointer capitalize transition-all duration-200 hover:bg-emerald-800 ${
                selectedCategory?.endpoint === category.endpoint
                  ? "bg-emerald-700 text-white font-semibold"
                  : "text-gray-300"
              }`}
            >
              {category.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CategoryDropdown;
