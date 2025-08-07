import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import UserCard from "./UserCard";

export default function SearchResults(){

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const query = queryParams.get("q"); 

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) return;
    setLoading(true);

    fetch(`https://dummyjson.com/users/search?q=${query}`)
      .then((res) => res.json())
      .then((data) => {
        setResults(data.users || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch results.");
        setLoading(false);
      });
  }, [query]); 

  return (
    <div className="search-results-page">
      <h1>Search Results for "{query}"</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="users-grid">
        {results.length > 0 ? (
          results.map((user) => (
            <UserCard key={user.id} user={user} />
          ))
        ) : (
          !loading && <p>No results found.</p>
        )}
      </div>
    </div>
  );
};

