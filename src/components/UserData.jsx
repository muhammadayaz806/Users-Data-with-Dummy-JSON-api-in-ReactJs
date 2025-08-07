import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import "../App.css";
import UserCard from "./UserCard.jsx";

// export default function UserData() {
//   const [userData, setUserData] = useState([]);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       const {
//         data: { users },
//       } = await axios.get("https://dummyjson.com/users");
//       setUserData(users);
//       console.log(users);
//     };
//     fetchUsers();
//   }, []);

//   return (
//     <>
//     <div>
//       <ul>
//         {userData.map((users) => (
//           <li key={users.id}>
//             {users.id} -{users.firstName} -{users.maidenName} -{users.lastName}{" "}
//             -{users.age} -{users.gender} -{users.email} -{users.phone} -
//             <li> {users.hair.color}</li>
//             <img src={users.image}/>
//           </li>
//         ))}
//       </ul>
//     </div>
//     </>
//   );
// }

const UsersData = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect(() => {
  //   fetch('https://dummyjson.com/users')
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setUsers(data.users);
  //       setLoading(false);
  //     })
  //     .catch(() => {
  //       setError('Failed to fetch users');
  //       setLoading(false);
  //     });
  // }, []);

  useEffect(() => {
    async function fetchUsers() {

      setLoading(false);
      setError(null);

      try {
        const res = await fetch("https://dummyjson.com/users");

        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await res.json();
        setUsers(data.users);
        setLoading(false);

      } catch (e) {
        setError(e.message || "Error");
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="users-container">
      <div className="users-grid">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UsersData;
