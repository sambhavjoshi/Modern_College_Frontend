import React, { Fragment, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import DataTable from "react-data-table-component";
import { ReactDialogBox } from "react-js-dialog-box";
import "react-js-dialog-box/dist/index.css";
import "../../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { Pagination } from "@mui/material";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

import "../Books/SearchBook.css";
import Loader from "../layout/Loader/Loader";
import { clearErrors, getAllFees, deleteFee } from "../../actions/feeActions";
import { toast } from "react-toastify";
import { DELETE_FEE_RESET } from "../../constants/feeConstant";
import FeeSidebar from "../layout/Loader/FeeSidebar";
import {
  degrees,
  collegeStreams,
  schoolStreams,
  customStyles,
} from "../../constant";

const SearchFee = () => {
  const dispatch = useDispatch();

  const { error, fees, loading, filterData, totalCount } = useSelector(
    (state) => state.allFees
  );

  const {
    error: deleteError,
    isDeleted,
    loading: deleteLoading,
  } = useSelector((state) => state.feeProfile);

  const [showPassword, setShowPassword] = useState(false);

  const [isOpen, setIsOpen] = useState(false);
  const [password, setPassword] = useState();
  const [id, setId] = useState();
  const [grade, setGrade] = useState();
  const [degree, setDegree] = useState();
  const [stream, setStream] = useState();
  const [hostel, setHostel] = useState();
  const [semester, setSemester] = useState();

  const [resultsPerPage, setResultsPerPage] = useState(15);
  const [cursor, setCursor] = useState(0);

  const [sortBy, setSortBy] = useState();
  const [sortOrder, setSortOrder] = useState();

  const [amountSort, setAmountSort] = useState(false);
  const [gradeSort, setGradeSort] = useState(false);
  const [semesterSort, setSemesterSort] = useState(false);

  const [cursorChange, setCursorChange] = useState(false);
  const [sortChange, setSortChange] = useState(false);
  const [resetFilter, setResetFilter] = useState(false);
  const [resultsPerPageChange, setResultsPerPageChange] = useState(false);
  const [handleFilter, setHandleFilter] = useState(false);

  const streamsArray = schoolStreams.concat(collegeStreams);

  const openDialog = () => {
    setIsOpen(true);
  };

  const closeDialog = () => {
    setPassword();
    setIsOpen(false);
  };

  const makeId = (id) => {
    setId(id);
  };

  const deleteSubmit = () => {
    const temp = password;
    closeDialog();
    dispatch(deleteFee(id, temp));
  };

  const successDelete = () => {
    toast.success("Fee record Deleted Successfully");
  };
  const failure = (error) => {
    toast.error(error);
  };

  const handlePageChange = (event) => {
    const page = parseInt(event.target.textContent);
    const offset = (page - 1) * resultsPerPage;
    setCursor(offset);
    setCursorChange(true);
  };

  const handleResultsPerPageChange = (event) => {
    setResultsPerPage(event.target.value);
    setCursor(0);
    setResultsPerPageChange(true);
  };

  const sortFunction = (type) => {
    if (type === "amount") {
      setAmountSort(!amountSort);
      setSortBy("amount");
      setSortOrder(amountSort);
    } else if (type === "semester") {
      setSemesterSort(!semesterSort);
      setSortBy("semester");
      setSortOrder(semesterSort);
    } else if (type === "grade") {
      setGradeSort(!gradeSort);
      setSortBy("grade");
      setSortOrder(gradeSort);
    }
    setSortChange(true);
  };

  {
    fees &&
      fees.forEach((fee, index) => {
        fee.num = cursor + index + 1;
      });
  }

  const columns = [
    {
      selector: (row) => <div className="cellData">{row.num}</div>,
    },
    {
      name: <div className="headings">DEGREE</div>,
      selector: (row) => <div className="cellData">{row.degree}</div>,
      wrap: true,
    },
    {
      name: <div className="headings">STREAM</div>,
      selector: (row) => <div className="cellData">{row.stream}</div>,
      wrap: true,
    },
    {
      name: (
        <div className="headings" onClick={() => sortFunction("semester")}>
          SEMESTER
        </div>
      ),
      selector: (row) => <div className="cellData">{row.semester}</div>,
      wrap: true,
      sortable: true,
    },
    {
      name: (
        <div className="headings" onClick={() => sortFunction("grade")}>
          GRADE
        </div>
      ),
      selector: (row) => <span className="cellData">{row.grade}</span>,
      wrap: true,
      sortable: true,
    },
    {
      name: <div className="headings">HOSTEL</div>,
      selector: (row) => (
        <div className="cellData">{row.hostel === true ? "YES" : "NO"}</div>
      ),
      wrap: true,
    },
    {
      name: (
        <div className="headings" onClick={() => sortFunction("amount")}>
          AMOUNT
        </div>
      ),
      selector: (row) => <span className="cellData">{row.amount}</span>,
      wrap: true,
      sortable: true,
    },
    {
      name: "",
      cell: (row) => (
        <a className="rlinks" href={`/update/fee/${row._id}`}>
          <button className="butn">EDIT</button>
        </a>
      ),
    },
    {
      name: "",
      cell: (row) => (
        <button
          onClick={() => {
            openDialog();
            makeId(row._id);
          }}
          className="delBtn"
        >
          DELETE
        </button>
      ),
    },
  ];

  const filterSubmit = (e) => {
    if (e) e.preventDefault();
    const filterParams = {
      hostel,
      degree,
      stream,
      semester,
      grade,
      sortBy,
      sortOrder,
      limit: resultsPerPage,
      cursor,
    };
    dispatch(getAllFees(filterParams));
  };

  useEffect(() => {
    if (error) {
      failure(error);
      dispatch(clearErrors());
    }

    if (deleteError) {
      failure(deleteError);
      dispatch(clearErrors());
    }

    if (isDeleted === true) {
      successDelete();
      dispatch({ type: DELETE_FEE_RESET });
    }

    if (cursorChange) {
      filterSubmit();
      setCursorChange(false);
    } else if (sortChange) {
      filterSubmit();
      setSortChange(false);
    } else if (resetFilter) {
      filterSubmit();
      setResetFilter(false);
    } else if (resultsPerPageChange) {
      filterSubmit();
      setResultsPerPageChange(false);
    } else if (handleFilter) {
      filterSubmit();
      setHandleFilter(false);
    } else if (filterData) {
      dispatch(
        getAllFees({
          ...filterData,
          limit: filterData.limit ? filterData.limit : 15,
        })
      );
      if (filterData.stream) setStream(filterData.stream);
      if (filterData.semester) setSemester(filterData.semester);
      if (filterData.degree) setDegree(filterData.degree);
      if (filterData.hostel) setHostel(filterData.hostel);
      if (filterData.grade) setGrade(filterData.grade);
      if (filterData.sortBy) setSortBy(filterData.sortBy);
      if (filterData.sortOrder) setSortOrder(filterData.sortOrder);
      if (filterData.limit) setResultsPerPage(filterData.limit);
      if (filterData.cursor) setCursor(filterData.cursor);
    } else filterSubmit();
  }, [
    dispatch,
    error,
    deleteError,
    isDeleted,
    cursorChange,
    sortChange,
    resetFilter,
    resultsPerPageChange,
    handleFilter,
  ]);

  return (
    <Fragment>
      {loading || deleteLoading ? (
        <Loader />
      ) : (
        <Fragment>
          {isOpen && (
            <ReactDialogBox
              closeBox={closeDialog}
              modalWidth="28%"
              headerBackgroundColor="rgb(192, 188, 188)"
              headerTextColor="rgb(39, 39, 39)"
              headerHeight="50"
              closeButtonColor="#D92736"
              bodyBackgroundColor="white"
              bodyTextColor="black"
              bodyHeight="35%"
              headerText="Enter Admin Password"
            >
              <div>
                <form className="loginForm" onSubmit={deleteSubmit}>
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
                  <button type="submit" className="btn btn-danger vmax1D">
                    DELETE
                  </button>
                </form>
              </div>
            </ReactDialogBox>
          )}
          <FeeSidebar />
          <div className="dashboard">
            <div className="filters">
              <div className="streamContainer filterDiv largeContainer">
                <label htmlFor="streamSelect">Stream</label>
                <select
                  id="streamSelect"
                  className="form-select streamSelect batch"
                  value={stream}
                  onChange={(e) => {
                    setStream(e.target.value);
                  }}
                >
                  <option value="">Select</option>
                  {streamsArray.map((stream) => (
                    <option key={stream} value={stream}>
                      {stream}
                    </option>
                  ))}
                </select>
              </div>

              <div className="degreeContainer filterDiv smallContainer">
                <label htmlFor="degreeSelect">Degree</label>
                <select
                  id="degreeSelect"
                  className="form-select degreeSelect batch"
                  value={degree}
                  onChange={(e) => {
                    setDegree(e.target.value);
                  }}
                >
                  <option value="">Select</option>
                  {degrees.map((degree) => (
                    <option key={degree} value={degree}>
                      {degree}
                    </option>
                  ))}
                </select>
              </div>

              <div className="semesterContainer filterDiv smallContainer">
                <label htmlFor="semesterSelect">Semester</label>
                <select
                  id="semesterSelect"
                  className="form-select semesterSelect batch"
                  value={semester}
                  onChange={(e) => {
                    setSemester(e.target.value);
                  }}
                >
                  <option value="">Select</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
                    <option key={semester} value={semester}>
                      {semester}
                    </option>
                  ))}
                </select>
              </div>

              <div className="semesterContainer filterDiv smallContainer">
                <label htmlFor="semesterSelect">Grade</label>
                <select
                  id="gradeSelect"
                  className="form-select semesterSelect batch"
                  value={grade}
                  onChange={(e) => {
                    setGrade(e.target.value);
                  }}
                >
                  <option value="">Select</option>
                  {[11, 12].map((grade) => (
                    <option key={grade} value={grade}>
                      {grade}
                    </option>
                  ))}
                </select>
              </div>

              <div className="hostelContainer filterDiv smallContainer">
                <label htmlFor="hostelSelect">Hostel</label>
                <select
                  id="hostelSelect"
                  className="form-select hostelSelect batch"
                  value={hostel}
                  onChange={(e) => {
                    setHostel(e.target.value);
                  }}
                >
                  <option value="">Select</option>
                  {["YES", "NO"].map((hostel) => (
                    <option key={hostel} value={hostel}>
                      {hostel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filterButtons">
                <button
                  className="applyButton"
                  onClick={() => {
                    setCursor(0);
                    setHandleFilter(true);
                  }}
                >
                  APPLY
                </button>
                <button
                  className="resetButton"
                  onClick={() => {
                    setDegree("");
                    setHostel("");
                    setStream("");
                    setSemester("");
                    setGrade("");
                    setSortBy("");
                    setSortOrder();
                    setCursor(0);
                    setResetFilter(true);
                  }}
                >
                  RESET
                </button>
              </div>
            </div>
            <div className="productListContainer">
              <DataTable
                columns={columns}
                data={fees}
                className="productListTable"
                highlightOnHover={true}
                persistTableHead={true}
                fixedHeader={true}
                striped={true}
                dense={true}
                customStyles={customStyles}
              />
              <div className="pagination">
                <div className="resultsPerPageBox">
                  <span>Results Per Page</span>
                  <select
                    className="form-select"
                    value={resultsPerPage}
                    onChange={handleResultsPerPageChange}
                  >
                    {[5, 15, 25, 50, 100].map((results) => (
                      <option key={results} value={results}>
                        {results} Records
                      </option>
                    ))}
                  </select>
                  <span>
                    Showing {cursor + 1} -{" "}
                    {Math.min(totalCount, cursor + resultsPerPage)} of{" "}
                    {totalCount}
                  </span>
                </div>
                <Pagination
                  count={Math.ceil(totalCount / resultsPerPage)}
                  color="primary"
                  onChange={handlePageChange}
                  page={Math.ceil(cursor / resultsPerPage) + 1}
                  siblingCount={2}
                />
              </div>
            </div>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};

export default SearchFee;
