import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import { BaseURL } from "../api/route";

const CreateQuestion = () => {
  const [newQuestion, setNewQuetion] = useState({
    title: "",
    description: "",
    author: "",
  });
  const [alertMssg, setAlertMssg] = useState(null);
  const [typealert, setTypeAlert] = useState("success");

  const navigate = useNavigate();

  const handleSubmitQuestion = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(BaseURL.QUESTIONS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newQuestion),
      });

      const data = await response.json();
      console.log("Posted:", data);
      setAlertMssg("Posted...");
      setTypeAlert("success");

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      console.error(" Error posting question:", error);
      setAlertMssg("error submiting questions");
      setTypeAlert("error");
    }
  };

  return (
    <div className="flex justify-start items-center min-h-screen bg-indigo-100">
      <h2 className="text-6xl  font-semibold  text-gray-600 justify-items-center m-20 p-40">
        Create Posts
      </h2>

      <div className="bg-white p-10 rounded-3xl shadow-lg w-full max-w-lg">
        <h4 className="text-4xl font-bold text-center text-zinc-600 mb-6">
          POSTS
        </h4>
        <div className="mb-4">
          {alertMssg && (
            <Alert
              message={alertMssg}
              type={typealert}
              onClick={setTimeout(() => setAlertMssg(null), 1000)}
              aria-label="Close alert"
            />
          )}
        </div>

        <form className="flex flex-col space-y-4">
          <input
            className="w-full bg-gray-100 rounded-xl p-3 border border-blue-400"
            type="text"
            name="username"
            placeholder="Enter username"
            value={newQuestion.title}
            required={true}
            onChange={(e) =>
              setNewQuetion({ ...newQuestion, title: e.target.value })
            }
          />
          <input
            className="w-full bg-gray-100 rounded-xl p-3 border border-blue-400"
            type="text"
            name="username"
            placeholder="author"
            value={newQuestion.author}
            onChange={(e) =>
              setNewQuetion({ ...newQuestion, author: e.target.value })
            }
          />
          <textarea
            className={`w-full bg-gray-100 rounded-xl p-3 h-28 resize-none ${
              newQuestion.description
                ? " border border-blue-400"
                : "border-red-300"
            }`}
            name="posts"
            placeholder="Posts..."
            value={newQuestion.description}
            onChange={(e) =>
              setNewQuetion({ ...newQuestion, description: e.target.value })
            }
          />

          <button
            disabled={
              !(
                newQuestion?.title &&
                newQuestion.description &&
                newQuestion?.author
              )
            }
            onClick={handleSubmitQuestion}
            className={`w-full ${
              !(
                newQuestion?.title &&
                newQuestion.description &&
                newQuestion?.author
              )
                ? "bg-blue-300"
                : "bg-blue-500 hover:bg-blue-600"
            }  rounded-xl text-white font-semibold p-3`}
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateQuestion;
