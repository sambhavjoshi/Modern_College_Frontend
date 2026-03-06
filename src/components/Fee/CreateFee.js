import React, { useState, useEffect, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import "../Admin/UpdateProfile.css";
import Loader from "../layout/Loader/Loader";
import FeeSidebar from "../layout/Loader/FeeSidebar";
import {createFee,clearErrors} from "../../actions/feeActions";
import { CREATE_FEE_RESET } from "../../constants/feeConstant";

const CreateFee = () => {
  const dispatch = useDispatch();
 // const navigate = useNavigate();

  const { loading, isCreated, error } = useSelector(
    (state) => state.newFee
  );

  const [stream,setStream] = useState();
  const [grade,setGrade] = useState();
  const [degree,setDegree] = useState();
  const [semester,setSemester] = useState();
  const [amount,setAmount] = useState();
  const [hostel,setHostel] = useState(false);

  const createSubmit = (e) => {
    e.preventDefault();
    try {
      const data = {
        stream,
        grade,
        degree,
        semester,
        hostel,
        amount
      };
      dispatch(createFee(data));
    } catch (err) {}
  };

  const success = () => {
    toast.success("Fee Created Successfully");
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
      dispatch({ type: CREATE_FEE_RESET });
    }
  }, [dispatch, error, isCreated]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <div className="cardUPR">
          <FeeSidebar />
          <h4>Create New Fee</h4>
          <form className="loginForm" onSubmit={createSubmit} novalidate="novalidate">
            <div className="password">
              <label htmlFor="degree" className="custom-label">Degree :</label>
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
              <label htmlFor="semester" className="custom-label">Semester :</label>
              <input
                id="semester"
                type="number"
                placeholder="semester"
                className="form-control filterSelect"
                required
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
              />
            </div>
            <div className="password">
              <label htmlFor="stream" className="custom-label">Stream :</label>
              <input
                id="stream"
                type="text"
                placeholder="stream"
                className="form-control filterSelect"
                required
                value={stream}
                onChange={(e) => setStream(e.target.value)}
              />
            </div>
            <div className="password">
              <label htmlFor="grade" className="custom-label">Grade :</label>
              <input
                id="grade"
                type="number"
                placeholder="grade"
                className="form-control filterSelect"
                required
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
              />
            </div>
            <div className="checkb">
               Hostel:
                <label className="checkl">
                  <input
                    type="checkbox"
                    checked={hostel}
                    onChange={()=>{
                        setHostel(!hostel)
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
              <label htmlFor="amount" className="custom-label">Amount :</label>
              <input
                id="amount"
                type="number"
                placeholder="amount in rupees"
                className="form-control filterSelect"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <input type="submit" value="CREATE" className="btn btn-primary vmax1D" />
          </form>
        </div>
      )}
    </Fragment>
  );
};
export default CreateFee;
