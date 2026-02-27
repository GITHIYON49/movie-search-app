import { useState } from "react";
import { Search } from "lucide-react";

function SearchBar({ onSearch }) {
  const [tearm, setTearm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(tearm);
    setTearm("");
  };
  return (
    <>
      <div className="w-full py-5  bg-white">
        <form
          className="w-11/12  flex items-center gap-1 justify-end"
          onSubmit={(e) => handleSubmit(e)}
        >
          <input
            type="text"
            value={tearm}
            onChange={(e) => setTearm(e.target.value)}
            placeholder="Search Movies..."
            className="w-4/5 md:w-1/2 lg:w-2/5 xl:w-1/4 py-2 px-7 outline-none border-none ring-2 ring-green-600 rounded-lg"
          />
          <button
            type="submit"
            className="p-2 bg-green-600 text-white cursor-pointer outline-none border-none active:scale-105 transition-all duration-300 ease-in-out"
          >
            <Search />
          </button>
        </form>
      </div>
    </>
  );
}

export default SearchBar;
