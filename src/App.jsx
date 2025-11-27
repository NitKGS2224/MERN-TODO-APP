import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CreateQuestion from "./pages/CreateQuestion"
import EditQuestion from "./pages/EditQuestion"
import QuestionsList from "./pages/QuestionsList"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<QuestionsList />} />
        <Route path="/create" element={<CreateQuestion />} />
        <Route path="/edit/:id" element={<EditQuestion />} /> 
      </Routes>
    </Router>
  );
}

export default App;