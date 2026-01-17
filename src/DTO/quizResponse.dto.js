class QuizResponse {
  constructor(id, marks, response = {}) {
    this.id = id;
    this.marks = marks;
    this.response = response; // Map<String, String>
  }
}

export default QuizResponse;
