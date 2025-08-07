import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./Header.jsx";
import UserList from "./UserList.jsx";
import UserData from "./UserData.jsx";
import UserDetails from "./UserDetails.jsx";

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <Router>
      <Header onSearch={setSearchQuery} />
      {/* <UserData/> */}
      <Routes>
        <Route
          path="/"
          element={
            // <UserList
            //   searchQuery={searchQuery}
            //   setSearchQuery={setSearchQuery}
            // />
            <UserDetails searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
          }
        />
      </Routes>
    </Router>
  );
}
