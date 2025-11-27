import React, { useState, useEffect } from "react";
import { BaseURL } from "../api/route";
import { useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import Pagination from "../components/Pagination";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";

function QuestionList() {
  const [questions, setQuestions] = useState([]);
  const [alertMssg, setAlertMssg] = useState(null);
  const [typealert, setTypeAlert] = useState("success");
  const [loading, setLoading] = useState(true);

  // PAGINATION STATE
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [questionsPerPage] = useState(10); // Items per page

  const navigate = useNavigate();

  useEffect(() => {
    fetchQuestions(currentPage);
  }, [currentPage]);

  const fetchQuestions = async (page) => {
    setLoading(true);
    try {
      const response = await fetch(
        `${BaseURL.QUESTIONS}?page=${page}&limit=${questionsPerPage}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Fetched:", result);

      if (result.success) {
        setQuestions(result.data || []);
      }
      // Set pagination info from backend
      if (result.pagination) {
        setTotalPages(result.pagination.totalPages);
        setTotalQuestions(result.pagination.totalQuestions);
        setCurrentPage(result.pagination.currentPage);
      }
    } catch (err) {
      console.error("Error fetching questions:", err);
      setAlertMssg("Error loading posts");
      setTypeAlert("error");
      setTimeout(() => setAlertMssg(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  // DELETE HANDLER
  const handleDelete = async (id) => {
    alert("delete?");
    try {
      const response = await fetch(BaseURL.DELETE_QUESTION(id), {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        setAlertMssg("Post deleted successfully!");
        setTypeAlert("success");

        if (questions.length === 1 && currentPage > 1) {
          setCurrentPage(currentPage - 1);
        } else {
          fetchQuestions(currentPage);
        }

        // setTimeout(() => setAlertMssg(null), 2000);
        // } else {
        //   throw new Error(data.message);
      }
    } catch (error) {
      console.error("Error deleting question:", error);
      setAlertMssg("Failed to delete post");
      setTypeAlert("error");
      setTimeout(() => setAlertMssg(null), 2000);
    }
  };

  //  EDIT HANDLER
  // const handleEdit = (id) => {
  //   navigate(`/edit/${id}`);
  // };

  // PAGE CHANGE HANDLER
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top
    }
  };

  return (
    <div className="bg-blue-100 min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-5xl font-bold text-gray-700 mb-2">All Posts</h2>
            <p className="text-gray-600">
              Showing {questions.length} of {totalQuestions} posts
            </p>
          </div>

          <button
            onClick={() => navigate("/create")}
            className="bg-blue-500 px-6 py-3 text-white rounded-xl cursor-pointer hover:bg-blue-600 transition-colors font-medium"
          >
            + Create Post
          </button>
        </div>

        {/* Alert Message */}
        {alertMssg && (
          <div className="mb-4">
            <Alert
              message={alertMssg}
              type={typealert}
              onClick={() => setAlertMssg(null)}
            />
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-2xl text-gray-600">Loading posts...</div>
          </div>
        ) : questions.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-lg text-center">
            <p className="text-gray-600 text-xl">No Post yet..!</p>
            <button
              onClick={() => navigate("/create")}
              className="mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
            >
              Create First Post
            </button>
          </div>
        ) : (
          <>
            {/* Questions Table */}

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-blue-500 text-white">
                      <th className="p-4 text-left text-lg font-semibold">#</th>
                      <th className="p-4 text-left text-lg font-semibold">
                        Title
                      </th>
                      <th className="p-4 text-left text-lg font-semibold">
                        Description
                      </th>
                      <th className="p-4 text-left text-lg font-semibold">
                        Author
                      </th>
                      <th className="p-4 text-center text-lg font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {questions.map((question, index) => (
                      <tr
                        key={question._id || question.id}
                        className={`${
                          index % 2 === 0 ? "bg-gray-50" : "bg-white"
                        } hover:bg-blue-50 transition-colors border-b border-gray-200`}
                      >
                        <td className="px-4 py-4 text-gray-600 font-medium">
                          {(currentPage - 1) * questionsPerPage + index + 1}
                        </td>
                        <td className="px-4 py-4 font-semibold text-gray-700">
                          {question.title}
                        </td>
                        <td className="px-4 py-4 text-gray-600">
                          {question.description.length > 100
                            ? question.description.substring(0, 100) + "..."
                            : question.description}
                        </td>
                        <td className="px-4 py-4 text-gray-600">
                          {question.author}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex justify-center gap-2">
                            <FaRegEdit
                              onClick={() => navigate(`/edit/${id}`)}
                              className="size-7 mr-5"
                            />

                            <RiDeleteBin6Line
                              onClick={() => handleDelete(question._id)}
                              className="size-7"
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Pagination Component */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}

            {/* Pagination Info */}
            <div className="text-center mt-4 text-gray-600">
              Page {currentPage} of {totalPages}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default QuestionList;
