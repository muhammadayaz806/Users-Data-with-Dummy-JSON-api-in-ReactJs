
import './App.css'
import Header from './components/Header'
import UserData from './components/UserData'
import UsersList from './components/UserList'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchResults from './components/SearchResults';
import { useState } from 'react';
import Index from './components/Index';


function App() {
  // const [searchQuery, setSearchQuery] = useState("");
  // return (
  //   // <>
  //   // <Header/>
  //   // <UsersList/>
  //   // <UserData/>
  //   // </>
  //   <Router>
  //     {/* <Header/> */}
  //     <Header onSearch={setSearchQuery} />
  //     <Routes>
  //       {/* <Route path="/" element={<UsersList />} /> */}
  //       {/* <Route path="/users/:skip" element={<UsersList />} /> */}
  //       {/* <Route path="/search-results" element={<SearchResults />} /> */}
  //       <Route path="/" element={<UsersList searchQuery={searchQuery} setSearchQuery={setSearchQuery} />} />
  //     </Routes>
  //   </Router>
  // )
  return(
    <Index/>
  )
}

export default App
