import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { Fragment, useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import WebFont from "webfontloader";
import { ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar/Navbar";
import LibraryHome from "./components/Home/LibraryHome";
import Login from "./components/Admin/Login";
import { loadAdmin } from "./actions/adminActions";
import UpdateProfile from "./components/Admin/UpdateProfile";
import UpdatePassword from "./components/Admin/UpdatePassword";
import CreateBook from "./components/Books/CreateBook";
import UpdateBook from "./components/Books/UpdateBook";
import WithdrawBook from "./components/Books/WithdrawBook";
import ReturnBook from "./components/Books/ReturnBook";
import SearchBook from "./components/Books/SearchBooks";
import SearchUsers from "./components/Users/SearchUsers";
import BookDetails from "./components/Books/BookDetails";
import Homepage from "./components/Home/Homepage";
import FeeHome from "./components/Home/FeeHome";
import CreateCollegeStudent from "./components/CollegeStudent/CreateCollegeStudent";
import CreateSchoolStudent from "./components/SchoolStudent/CreateSchoolStudent";
import CreateFee from "./components/Fee/CreateFee";
import SearchCollegeStudent from "./components/CollegeStudent/SearchCollegeStudent";
import SearchSchoolStudent from "./components/SchoolStudent/SearchSchoolStudent";
import SearchFee from "./components/Fee/SearchFee";
import UpdateCollegeStudent from "./components/CollegeStudent/UpdateCollegeStudent";
import UpdateSchoolStudent from "./components/SchoolStudent/UpdateSchoolStudent";
import UpdateFee from "./components/Fee/UpdateFee";
import CollegeStudentDetails from "./components/CollegeStudent/CollegeStudentDetails";
import SchoolStudentDetails from "./components/SchoolStudent/SchoolStudentDetails";
import SchoolFeeReceipt from "./components/SchoolStudent/SchoolFeeReceipt";
import CollegeFeeReceipt from "./components/CollegeStudent/CollegeFeeReceipt";
import InventoryHome from "./components/Home/InventoryHome";
import CreateItem from "./components/Inventory/CreateItem";
import ItemDetails from "./components/Inventory/ItemDetails";
import UpdateItem from "./components/Inventory/UpdateItem";
import BotanyLab from "./components/Inventory/BotanyLab";
import ZoologyLab from "./components/Inventory/ZoologyLab";
import PhysicsLab from "./components/Inventory/PhysicsLab";
import ChemistryLab from "./components/Inventory/ChemistryLab";
import ItLab from "./components/Inventory/ItLab";
import Mess from "./components/Inventory/Mess";
import Infrastructure from "./components/Inventory/Infrastructure";
import MisHome from "./components/Home/MisHome";
import CreateStaff from "./components/Staff/CreateStaff";
import SearchStaff from "./components/Staff/SearchStaff";
import UpdateStaff from "./components/Staff/UpdateStaff";
import StaffDetails from "./components/Staff/StaffDetails";

function App() {
  const dispatch = useDispatch();

  const { isAuthenticated } = useSelector((state) => state.admin);

  useEffect(() => {
    WebFont.load({
      google: {
        families: ["Merriweather", "Roboto", "Chilanka"],
      },
    });
    dispatch(loadAdmin());
  }, []);

  /*<Route element={<ProtectedRoute />}>
                <Route exact path = "/" element={<Home/>} />
            </Route>*/
  return (
    <Router>
      {isAuthenticated && <Navbar />}
      <Routes>
        
          <Route exact path="/login" element={<Login />} />
 
          <Route exact path="book/search" element={isAuthenticated ? <SearchBook /> : <Login/>} />    
          <Route exact path="user/search" element={isAuthenticated ? <SearchUsers /> : <Login/>} />
          <Route exact path="collegeStudent/search" element={isAuthenticated ? <SearchCollegeStudent /> : <Login/>} />
          <Route exact path="schoolStudent/search" element={isAuthenticated ? <SearchSchoolStudent /> : <Login/>} />
          <Route exact path="fee/search" element={isAuthenticated ? <SearchFee /> : <Login/>} />
          <Route exact path="staff/search" element={isAuthenticated ? <SearchStaff /> : <Login/>} />
          <Route exact path="lab/botany" element={isAuthenticated ? <BotanyLab /> : <Login/>} />
          <Route exact path="lab/zoology" element={isAuthenticated ? <ZoologyLab /> : <Login/>} />
          <Route exact path="lab/mess" element={isAuthenticated ? <Mess /> : <Login/>} />
          <Route exact path="lab/it" element={isAuthenticated ? <ItLab /> : <Login/>} />
          <Route exact path="lab/infrastructure" element={isAuthenticated ? <Infrastructure /> : <Login/>} />
          <Route exact path="lab/physics" element={isAuthenticated ? <PhysicsLab /> : <Login/>} />
          <Route exact path="lab/chemistry" element={isAuthenticated ? <ChemistryLab /> : <Login/>} />
          <Route exact path="book/withdraw" element={isAuthenticated ? <WithdrawBook />:<Login/>} />
          <Route exact path="book/return" element={isAuthenticated ? <ReturnBook />:<Login/>} />
          <Route exact path="/profile" element={isAuthenticated ? <UpdateProfile />:<Login/>} />
          <Route exact path="/update/password" element={isAuthenticated ? <UpdatePassword />:<Login/>} />
          <Route exact path="/book/create" element={isAuthenticated ? <CreateBook />:<Login/>} />
          <Route exact path="/collegeStudent/create" element={isAuthenticated ? <CreateCollegeStudent />:<Login/>} />
          <Route exact path="/schoolStudent/create" element={isAuthenticated ? <CreateSchoolStudent />:<Login/>} />
          <Route exact path="/item/create" element={isAuthenticated ? <CreateItem />:<Login/>} />
          <Route exact path="/fee/create" element={isAuthenticated ? <CreateFee />:<Login/>} />
          <Route exact path="/staff/create" element={isAuthenticated ? <CreateStaff />:<Login/>} />
          <Route exact path="/library" element={isAuthenticated ? <LibraryHome /> : <Login/>} />
          <Route exact path="/fee" element={isAuthenticated ? <FeeHome /> : <Login/>} />
          <Route exact path="/inventory" element={isAuthenticated ? <InventoryHome /> : <Login/>} />
          <Route exact path="/mis" element={isAuthenticated ? <MisHome/> : <Login/>} />
          <Route exact path="book/:id" element={isAuthenticated ? <BookDetails /> : <Login/>} />
          <Route exact path="collegeStudent/:id" element={isAuthenticated ? <CollegeStudentDetails /> : <Login/>} />
          <Route exact path="schoolStudent/:id" element={isAuthenticated ? <SchoolStudentDetails /> : <Login/>} />
          <Route exact path="schoolReceipt/:id" element={isAuthenticated ? <SchoolFeeReceipt /> : <Login/>} />
          <Route exact path="collegeReceipt/:id" element={isAuthenticated ? <CollegeFeeReceipt /> : <Login/>} />
          <Route exact path="item/:id" element={isAuthenticated ? <ItemDetails /> : <Login/>} />
          <Route exact path="staff/:id" element={isAuthenticated ? <StaffDetails /> : <Login/>} />
          <Route exact path="/update/book/:id" element={isAuthenticated ? <UpdateBook /> : <Login/>} />
          <Route exact path="/update/collegeStudent/:id" element={isAuthenticated ? <UpdateCollegeStudent /> : <Login/>} />    
          <Route exact path="/update/schoolStudent/:id" element={isAuthenticated ? <UpdateSchoolStudent /> : <Login/>} />
          <Route exact path="/update/staff/:id" element={isAuthenticated ? <UpdateStaff /> : <Login/>} />  
          <Route exact path="/update/fee/:id" element={isAuthenticated ? <UpdateFee /> : <Login/>} /> 
          <Route exact path="/update/item/:id" element={isAuthenticated ? <UpdateItem /> : <Login/>} />    
          <Route exact path="/" element={isAuthenticated ? <Homepage /> : <Login/>} />
        
      </Routes>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </Router>
  );
}

export default App;
