// export default function Header() {

//     function handleSearch(e) {
//         e.preventDefault();
//         const userInput = e.target.value;
//         console.log(userInput);
//     }

//     return(
//         <header>
//             <div>
//             <h1>Users Data</h1>
//             <form action="">
//             <input type="text" placeholder="" />
//             <button onSubmit={handleSearch}>Search</button>
//             </form>
//             </div>
//         </header>
//     )
// }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

export default function Header({ onSearch }) {
  function handleInputChange(e) {
    onSearch(e.target.value.trim());
    console.log(e.target.value.trim());
  }

  // const [query, setQuery] = useState("");

  // const navigate = useNavigate();

  // function handleSearch(e){
  //   e.preventDefault();
  //   // if (!query.trim()) return;
  //   // navigate(`/search-results?q=${query}`);
  //   // setQuery("");
  //   onSearch(query.trim());
  //   setQuery("");

  // };

  // function handleInputChange(e) {
  //   const newQuery = e.target.value;
  //   setQuery(newQuery);
  //   onSearch(newQuery.trim()); // Call API on each input change
  // }

  return (
    <header>
      <div>
        <h1>Users Data</h1>
        {/* <form onSubmit={handleSearch}> */}
        <input
          type="text"
          placeholder="Search users"
          // value={query}
          onChange={(e) => onSearch(e.target.value.trim())}
        />
        {/* <button type="submit">Search</button>
        </form> */}
      </div>
    </header>
  );
}
