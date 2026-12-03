var quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which language is used to make web pages interactive?", answer: "javascript" },
  { question: "How many days are there in a week?", answer: "7" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is 5 + 3?", answer: "8" }
];

function runQuiz() {
  var score = 0;

  for (var i = 0; i < quizQuestions.length; i++) {
    var userInput = prompt("Question " + (i + 1) + ": " + quizQuestions[i].question);

    var userAnswer = userInput.toLowerCase().trim();

    if (userAnswer === quizQuestions[i].answer) {
      score = score + 1;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }
  alert("Quiz finished! Your score is " + score + " out of " + quizQuestions.length);
}
runQuiz();