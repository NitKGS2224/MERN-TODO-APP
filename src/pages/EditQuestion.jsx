import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Alert from "../components/Alert";
import { BaseURL } from "../api/route";

const EditQuestion = () => {
  const [question, setQuestion] = useState({
    title: "",
    description: "",
    author: "",
  });
  const [alertMssg, setAlertMssg] = useState(null);
  const [typealert, setTypeAlert] = useState("success");
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchQuestion();
  }, [id]);

  const fetchQuestion = async () => {
    try {
      const response = await fetch(BaseURL.GET_QUESTION(id));
      
      if (!response.ok) {
        throw new Error("Failed to fetch question");
      }

      const result = await response.json();
      
      if (result.success) {
        setQuestion(result.data);
      } else {
        z(result.message);
      }
    } catch (error) {
      console.error("Error fetching question:", error);
      setAlertMssg("Error loading question");
      setTypeAlert("error");
    } finally {
      setLoading(false);
    }
  };

  //UPDATE QUESTION 
  const handleUpdateQuestion = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch(BaseURL.UPDATE_QUESTION(id), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(question),
      });

      const data = await response.json();
      
      if (data.success) {
        setAlertMssg("Post updated successfully!");
        setTypeAlert("success");

        setTimeout(() => {
          navigate("/");
        }, 1000);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error("Error updating question:", error);
      setAlertMssg("Error updating post");
      setTypeAlert("error");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-indigo-100">
        <p className="text-2xl text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex justify-start items-center min-h-screen bg-indigo-100">
      <h2 className="text-6xl font-semibold text-gray-600 justify-items-center m-20 p-40">
        Edit Post
      </h2>

      <div className="bg-white p-10 rounded-3xl shadow-lg w-full max-w-lg">
        <h4 className="text-4xl font-bold text-center text-zinc-600 mb-6">
          UPDATE POST
        </h4>
        
      
        <div className="mb-4">
          {alertMssg && (
            <Alert
              message={alertMssg}
              type={typealert}
              onClick={() => setAlertMssg(null)}
            />
          )}
        </div>

        <form className="flex flex-col space-y-4" onSubmit={handleUpdateQuestion}>
       
          <input
            className="w-full bg-gray-100 rounded-xl p-3 border border-blue-400"
            type="text"
            name="title"
            placeholder="Enter title"
            value={question.title}
            required={true}
            onChange={(e) =>
              setQuestion({ ...question, title: e.target.value })
            }
          />

        
          <input
            className="w-full bg-gray-100 rounded-xl p-3 border border-blue-400"
            type="text"
            name="author"
            placeholder="Author"
            value={question.author}
            onChange={(e) =>
              setQuestion({ ...question, author: e.target.value })
            }
          />

      
          <textarea
            className={`w-full bg-gray-100 rounded-xl p-3 h-28 resize-none ${
              question.description
                ? "border border-blue-400"
                : "border-red-300"
            }`}
            name="description"
            placeholder="Description..."
            value={question.description}
            onChange={(e) =>
              setQuestion({ ...question, description: e.target.value })
            }
          />

          
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-full bg-gray-500 hover:bg-gray-600 rounded-xl text-white font-semibold p-3"
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={
                !(question.title && question.description && question.author)
              }
              className={`w-full ${
                !(question.title && question.description && question.author)
                  ? "bg-blue-300"
                  : "bg-blue-500 hover:bg-blue-600"
              } rounded-xl text-white font-semibold p-3`}
            >
              Update Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditQuestion; 