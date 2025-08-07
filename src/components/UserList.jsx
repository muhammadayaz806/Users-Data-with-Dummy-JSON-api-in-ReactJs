import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import UserCard from "./UserCard";
import "../App.css";

export default function UserList({ searchQuery, setSearchQuery }) {
  // const { skip = 0 } = useParams();
  // const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [skip, setSkip] = useState(0);

  const limit = 5;
  const maxLimit = 30;

  useEffect(() => {
    setLoading(true);

    let url = searchQuery
      ? `https://dummyjson.com/users/search?q=${searchQuery}`
      : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;

    // fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`)
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users || []);
        setLoading(false);
        console.log(data);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [skip, searchQuery]);

  function handleNextPage() {
    // const nextSkip = parseInt(skip) + limit;
    // if (nextSkip < maxLimit) {
    //   navigate(`/users/${nextSkip}`);
    // }
    // if (searchQuery) {
    //   return;
    // }
    setSkip((prevSkip) => {
      const nextSkip = prevSkip + limit;
      return nextSkip < maxLimit ? nextSkip : prevSkip;
    });
  }

  function handlePrevPage() {
    // if (searchQuery) {
    //   return;
    // }
    setSkip((prevSkip) => {
      const nextSkip = prevSkip - limit;
      return nextSkip >= 0 ? nextSkip : prevSkip;
    });
  }

  return (
    <div className="users-container">
      {/* <h1>Users List (Page {skip / limit + 1})</h1> */}
      <h1>
        {searchQuery
          ? `Search Results for "${searchQuery}"`
          : `Users List (Page ${skip / limit + 1})`}
      </h1>

      <div className="users-grid">
        {/* {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))} */}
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

      {/* <button
        className="load-more"
        onClick={handleNextPage}
        disabled={loading || parseInt(skip) + limit >= maxLimit}
      >
        {loading ? "Loading..." : "Next Page"}
      </button> */}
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
