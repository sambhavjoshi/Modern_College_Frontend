import React, { useState, useEffect, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

import "../Admin/UpdateProfile.css";
import Loader from "../layout/Loader/Loader";
import MisSidebar from "../layout/Loader/MisSidebar";
import { CREATE_STAFF_RESET } from "../../constants/staffConstant";
import { createStaff, clearErrors } from "../../actions/staffActions";

const CreateStaff = () => {
  const dispatch = useDispatch();
  // const navigate = useNavigate();

  const { loading, isCreated, error } = useSelector((state) => state.newStaff);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowFormatted = tomorrow.toISOString().split("T")[0];

  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState();
  const [phone, setPhone] = useState();
  const [qualification, setQualification] = useState();
  const [salary, setSalary] = useState();
  const [leavesAllowed, setLeavesAllowed] = useState();
  const [dateOfJoining, setDateOfJoining] = useState();
  const [experience, setExperience] = useState();
  const [designation, setDesignation] = useState();
  const [subject, setSubject] = useState();
  const [password, setPassword] = useState();
  const [photo, setPhoto] = useState(null);
  const [pgCertificate, setPgCertificate] = useState(null);
  const [appointment, setAppointment] = useState(null);
  const [aadhar, setAadhar] = useState(null);

  const createSubmit = (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("qualification", qualification);
      formData.append("salary", salary);
      formData.append("leavesAllowed", leavesAllowed);
      formData.append("dateOfJoining", dateOfJoining);
      formData.append("experience", experience);
      formData.append("designation", designation);
      formData.append("subject", subject);
      formData.append("password", password);
      if (photo) {
        formData.append("photo", photo);
      }
      if (pgCertificate) {
        formData.append("pgCertificate", pgCertificate);
      }
      if (aadhar) {
        formData.append("aadhar", aadhar);
      }
      if (appointment) {
        formData.append("appointment", appointment);
      }
      dispatch(createStaff(formData));
    } catch (err) {
      console.error(err);
    }
  };

  const success = () => {
    toast.success("Staff Created Successfully");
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
      dispatch({ type: CREATE_STAFF_RESET });
    }
  }, [dispatch, error, isCreated]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <div className="cardUPR">
          <MisSidebar />
          <h4>Create New Staff</h4>
          <form className="loginForm" onSubmit={createSubmit}>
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
            <div className="password">
              <label className="custom-label" htmlFor="phone">
                Phone :
              </label>
              <input
                type="text"
                placeholder="staff Phone Number"
                className="form-control filterSelect"
                id="phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="qualification">
                Qualification :
              </label>
              <input
                type="text"
                placeholder="maximum qualification"
                className="form-control filterSelect"
                id="qualification"
                required
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="salary">
                Salary :
              </label>
              <input
                type="number"
                placeholder="salary"
                className="form-control filterSelect"
                id="salary"
                required
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="leavesAllowed">
                Leaves Allowed :
              </label>
              <input
                type="number"
                placeholder="leavesAllowed"
                className="form-control filterSelect"
                id="leavesAllowed"
                required
                value={leavesAllowed}
                onChange={(e) => setLeavesAllowed(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="experience">
                Experience :
              </label>
              <input
                type="number"
                placeholder="experience in years"
                className="form-control filterSelect"
                id="experience"
                required
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="designation">
                Designation :
              </label>
              <input
                type="text"
                placeholder="designation"
                className="form-control filterSelect"
                id="designation"
                required
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="subject">
                Subject :
              </label>
              <input
                type="text"
                placeholder="subject"
                className="form-control filterSelect"
                id="subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="dateOfJoining">
                Date Of Joining :
              </label>
              <input
                type="date"
                placeholder="date of joining"
                className="form-control filterSelect"
                required
                id="dateOfJoining"
                value={dateOfJoining}
                onChange={(e) => setDateOfJoining(e.target.value)}
                max={tomorrowFormatted}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="photo">
                Photo :
              </label>
              <input
                id="photo"
                className="form-control filterSelect"
                type="file"
                accept="application/pdf"
                onChange={(e) => setPhoto(e.target.files[0])}
              />
            </div>

            <div className="password">
              <label className="custom-label" htmlFor="pgCertificate">
                Highest Degree Certificate :
              </label>
              <input
                id="pgCertificate"
                className="form-control filterSelect"
                type="file"
                accept="application/pdf"
                onChange={(e) => setPgCertificate(e.target.files[0])}
              />
            </div>

            <div className="password">
              <label className="custom-label" htmlFor="aadhar">
                Aadhar :
              </label>
              <input
                id="aadhar"
                className="form-control filterSelect"
                type="file"
                accept="application/pdf"
                onChange={(e) => setAadhar(e.target.files[0])}
              />
            </div>

            <div className="password">
              <label className="custom-label vmax1D" htmlFor="appointment">
                Appointment :
              </label>
              <input
                id="appointment"
                className="form-control filterSelect"
                type="file"
                accept="application/pdf"
                onChange={(e) => setAppointment(e.target.files[0])}
              />
            </div>
            <div className="password">
              <label className="custom-label" htmlFor="password">
                Password :
              </label>
              <div className="input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Admin Password"
                  className="form-control filterSelect"
                  id="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div
                  className="icon-container"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </div>
              </div>
            </div>
            <input
              type="submit"
              value="CREATE"
              className="btn btn-primary vmax1D"
            />
          </form>
        </div>
      )}
    </Fragment>
  );
};
export default CreateStaff;
