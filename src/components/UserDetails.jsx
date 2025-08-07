import { useEffect, useState } from "react";
import UserCard from "./UserCard";
import "../App.css";

export default function UserDetails({ searchQuery, setSearchQuery }) {
  const [allUsers, setAllUsers] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [skip, setSkip] = useState(0);

  const limit = 5;
  const maxLimit = 30;

  useEffect(() => {
    let url = searchQuery
      ? `https://dummyjson.com/users/search?q=${searchQuery}`
      : 'https://dummyjson.com/users';

    async function fetchUsers() {
      setLoading(true);

      try {
        const res = await fetch(url);

        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await res.json();
        const fetchedUsers = data.users || [];

        if (!searchQuery) {
          setAllUsers(fetchedUsers);
        }
        console.log(allUsers);

        setUsers(fetchedUsers);
        console.log(users);
        setLoading(false);
      } catch (e) {
        console.error(e.message || "Error");
        setLoading(false);
      }
    }

    fetchUsers();
  }, [searchQuery]);

  useEffect(() => {
    if (!searchQuery) {
      const paginatedUsers = allUsers.slice(skip, skip + limit);
      setUsers(paginatedUsers);
    }
  }, [skip, allUsers, searchQuery]);

  function handleNextPage() {
    setSkip((prevSkip) => {
      const nextSkip = prevSkip + limit;
      return nextSkip < maxLimit ? nextSkip : prevSkip;
    });
  }

  function handlePrevPage() {
    setSkip((prevSkip) => {
      const nextSkip = prevSkip - limit;
      return nextSkip >= 0 ? nextSkip : prevSkip;
    });
  }

  return (
    <div className="users-container">
      <h1>
        {searchQuery
          ? `Search Results for "${searchQuery}"`
          : `Users List (Page ${skip / limit + 1})`}
      </h1>

      <div className="users-grid">
        {users.length > 0 ? (
          users.map((user) => <UserCard key={user.id} user={user} />)
        ) : (
          <p>No users found.</p>
        )}
      </div>

      {searchQuery && (
        <button className="back-button" onClick={() => setSearchQuery("")}>
          Back
        </button>
      )}

      {!searchQuery && (
        <div className="buttons">
          <button
            className="prev-page"
            onClick={handlePrevPage}
            disabled={loading || skip === 0}
          >
            {loading ? "Loading..." : "Previous Page"}
          </button>
          <button
            className="load-more"
            onClick={handleNextPage}
            disabled={loading || skip + limit >= maxLimit}
          >
            {loading ? "Loading..." : "Next Page"}
          </button>
        </div>
      )}
    </div>
  );
}
