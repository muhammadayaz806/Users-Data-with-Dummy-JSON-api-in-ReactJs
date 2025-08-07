
// const UserCard = ({ users }) => {
//   return (
//     <div className="user-card">
//       <img src={users.image} alt={users.firstName} className="user-avatar" />
//       <h2>{users.firstName} {users.lastName}</h2>
//       <p>Email: {users.email}</p>
//       <p>Age: {users.age}</p>
//       <p>Gender: {users.gender}</p>
//     </div>
//   );
// };

// export default UserCard;


import '../App.css';

export default function UserCard({ user }){
  return (
    <div className="user-card">
      <img src={user.image} alt={user.firstName} className="user-avatar" />
      <h2>{user.firstName} {user.maidenName} {user.lastName}</h2>
      <p>User Id: {user.id}</p>
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>
      <p>Gender: {user.gender}</p>
      <p>Phone: {user.phone}</p>
      <p>Username: {user.username}</p>
      <p>Password: {user.password}</p>
      <p>DOB: {user.birthDate}</p>
      <p>Blood Group: {user.bloodGroup}</p>
      <p>Height: {user.height}</p>
      <p>Weight: {user.weight}</p>
      <p>Eye Color: {user.eyeColor}</p>
      <p>Hair Color: {user.hair.color}</p>
      <p>Hair Type: {user.hair.type}</p>
      <p>Ip Address: {user.ip}</p>
      <p>Address: {user.address.address}, {user.address.city}, {user.address.state}</p>
      <p>Postal Code: {user.address.stateCode}, {user.address.postalCode}</p>
      <p>Coordinates: Latitude: {user.address.coordinates.lat} Longitude: {user.address.coordinates.lng}</p>
      <p>Country: {user.address.country}</p>
      <p>Mac Address: {user.macAddress}</p>
      <p>University: {user.university}</p>
    </div>
  );
};


