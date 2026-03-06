import React, { useState, useEffect, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import "../Admin/UpdateProfile.css";
import FeeSidebar from "../layout/Loader/FeeSidebar";
import {
  clearErrors,
  createCollegeStudent,
  createCollegeStudentFromExcelFile,
} from "../../actions/collegeStudentActions";
import { CREATE_CSTUDENT_RESET } from "../../constants/collegeStudentConstant";

const CreateCollegeStudent = () => {
  const dispatch = useDispatch();
  // const navigate = useNavigate();

  const { loading, isCreated, error } = useSelector(
    (state) => state.newCollegeStudent
  );

  const [sonOf, setSonOf] = useState();
  const [name, setName] = useState();
  const [rollNo, setRollNo] = useState();
  const [phone, setPhone] = useState();
  const [parentsPhone, setParentsPhone] = useState();
  const [stream, setStream] = useState();
  const [degree, setDegree] = useState();
  const [semester, setSemester] = useState();
  const [discounted, setDiscounted] = useState();
  const [address, setAddress] = useState();
  const [hostel, setHostel] = useState(false);
  const [file, setFile] = useState(null);

  const createSubmit = (e) => {
    e.preventDefault();
    try {
      const temp = {
        sonOf: {
          name: sonOf,
          phone: parentsPhone,
        },
      };
      const data = {
        ...temp,
        name,
        rollNo,
        phone,
        stream,
        degree,
        semester,
        address,
        hostel,
        discounted,
      };
      dispatch(createCollegeStudent(data));
    } catch (err) {}
  };

  const onFileUpload = (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("file", file);
      dispatch(createCollegeStudentFromExcelFile(formData));
    } catch (err) {
      console.log(err);
    }
  };

  const success = () => {
    toast.success("Student Created Successfully");
  };
  const failure = (error) => {
    toast.error(error);
  };
  useEffect(() => {
    if (error) {
      failure(error);
      dispatch(clearErrors());
    }

    if (isCreated) {
      //  alert.success("Profile updated successfully");
      success();
      dispatch({ type: CREATE_CSTUDENT_RESET });
    }
  }, [dispatch, error, isCreated]);

  return (
    <div className="cardUPR">
      <FeeSidebar />
      <div className="createHeaders">
        <p>Create New Degree Student</p>
        <p>Upload Excel File</p>
      </div>
      <div className="createDivsContainer">
        <div className="createSingleContainer">
          <form
            className="loginForm"
            onSubmit={createSubmit}
            disabled={loading}
          >
            <div className="loginPhone">
              <label className="custom-label" htmlFor="name">
                Name :
              </label>
              <input
                type="text"
                placeholder="name"
                className="form-control filterSelect"
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="Author">
              <label className="custom-label" htmlFor="parentName">
                Son/Daughter of :
              </label>
              <input
                type="text"
                placeholder="son/daughter Of"
                className="form-control filterSelect"
                id="parentName"
                required
                value={sonOf}
                onChange={(e) => setSonOf(e.target.value)}
              ></input>
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="studentPhone">
                Student Phone Number :
              </label>
              <input
                type="text"
                placeholder="student Phone Number"
                id="studentPhone"
                className="form-control filterSelect"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="parentsPhone">
                Parent's Phone Number :
              </label>
              <input
                type="text"
                placeholder="parent's phone"
                id="parentsPhone"
                className="form-control filterSelect"
                required
                value={parentsPhone}
                onChange={(e) => setParentsPhone(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="address">
                Address :
              </label>
              <input
                type="text"
                placeholder="address"
                id="address"
                className="form-control filterSelect"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            <div className="password">
              <label htmlFor="degree" className="custom-label">
                Degree :
              </label>
              <input
                type="text"
                placeholder="degree"
                className="form-control filterSelect"
                id="degree"
                required
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="stream">
                Stream :
              </label>
              <input
                type="text"
                placeholder="stream"
                className="form-control filterSelect"
                id="stream"
                required
                value={stream}
                onChange={(e) => setStream(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="semester">
                Semester :
              </label>
              <input
                type="number"
                placeholder="semester"
                className="form-control filterSelect"
                id="semester"
                required
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="rollNumber">
                Roll No. :
              </label>
              <input
                type="text"
                placeholder="roll number"
                id="rollNumber"
                className="form-control filterSelect"
                required
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
              />
            </div>
            <div className="checkb">
              Hostel:
              <label className="checkl">
                <input
                  type="checkbox"
                  checked={hostel}
                  onChange={() => {
                    setHostel(!hostel);
                  }}
                />
                Yes
              </label>
              <label className="checkl">
                <input
                  type="checkbox"
                  checked={!hostel}
                  onChange={() => setHostel(!hostel)}
                />
                No
              </label>
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="discounted">
                Discount :
              </label>
              <input
                type="number"
                placeholder="discounted amount in rupees"
                className="form-control filterSelect"
                id="discounted"
                required
                value={discounted}
                onChange={(e) => setDiscounted(e.target.value)}
              />
            </div>
            <input
              type="submit"
              value="CREATE"
              className="btn btn-primary vmax1D"
              disabled={loading}
            />
          </form>
        </div>
        <div className="createMultipleContainer">
          <div className="password">
            <label className="custom-label" htmlFor="collegeStudentExcel">
              Choose Excel File With College Students Data :
            </label>
            <input
              id="collegeStudentExcel"
              className="form-control filterSelect vmax1D"
              type="file"
              accept="application/xlsx"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          <button
            onClick={onFileUpload}
            disabled={loading}
            className="btn btn-primary"
          >
            UPLOAD
          </button>
        </div>
      </div>
    </div>
  );
};
export default CreateCollegeStudent;
