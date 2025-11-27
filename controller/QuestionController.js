
import Question from "../Models/Question.js";

export const getAllQuestions = async (req, res) => {

  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10


    const skip = (page - 1) * limit;

    const totalQuestions = await Question.countDocuments()

    const totalPages = Math.ceil(totalQuestions / limit)

    const questions = await Question.find()
      .skip(skip)
      .limit(limit)

    res.json({
      success: true,
      data: questions,
      pagination: {
        currentPage: page,
        totalPages: totalPages,
        totalQuestions: totalQuestions,
        questionsPerPage: limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    })
  } catch (error) {
    console.error("Error in getAllQuestions:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const createQuestion = async (req, res) => {
  try {
    const { title, description, author } = req.body;
    if (!title || !description || !author) {
      return res.status(400).json({ message: "Missing fields" });
    }
    const question = new Question({ title, description, author });
    await question.save();
    await question.populate("author");
    res.json({ message: "Question created successfully", data: question });

  } catch (error) {
    console.error("Error in createQuestion:", error);
    res.json({ message: "Server error", error: error.message });
  }
};
export const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, author } = req.body;
    // Find and update the question
    const updatedQuestion = await Question.findByIdAndUpdate(
      id,
      { title, description, author },
      { new: true, runValidators: true }
    );

    if (!updatedQuestion) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Question updated successfully',
      data: updatedQuestion
    });

  } catch (error) {
    console.error('Error updating question:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

//DELETE QUESTION 
export const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete the question
    const deletedQuestion = await Question.findByIdAndDelete(id);

    if (!deletedQuestion) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.json({
      success: true,
      message: 'Question deleted successfully',
      data: deletedQuestion
    });
  } catch (error) {
    console.error('Error deleting question:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

//  GET SINGLE QUESTION
export const getQuestionById = async (req, res) => {
  try {
    const { id } = req.params;

    const question = await Question.findById(id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.json({
      success: true,
      data: question
    });
  } catch (error) {
    console.error('Error fetching question:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};