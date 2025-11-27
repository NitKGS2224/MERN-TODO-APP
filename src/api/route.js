const BASE_URL = "http://localhost:8080/api";

export const BaseURL = {

  QUESTIONS: `${BASE_URL}/questions`,

  GET_PAGINATED_QUESTIONS: (page, limit) => 
    `${BASE_URL}/questions?page=${page}&limit=${limit}`, 
  
  GET_QUESTION: (id) => `${BASE_URL}/questions/${id}`,


  UPDATE_QUESTION: (id) => `${BASE_URL}/questions/${id}`,


  DELETE_QUESTION: (id) => `${BASE_URL}/questions/${id}`,
};