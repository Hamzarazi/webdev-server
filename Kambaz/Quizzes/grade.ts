// Scores a set of answers against a quiz. Used for student attempts and faculty previews.
const normalize = (text, caseSensitive) => {
  const trimmed = String(text ?? "").trim();
  return caseSensitive ? trimmed : trimmed.toLowerCase();
};
export function isCorrect(question, answer) {
  if (answer === undefined || answer === null || answer === "") return false;
  switch (question.type) {
    case "MULTIPLE_CHOICE": {
      const choice = (question.choices || []).find((c) => c._id === answer);
      return Boolean(choice && choice.correct);
    }
    case "TRUE_FALSE":
      return (answer === true || answer === "true") === question.correctAnswer;
    case "FILL_IN_BLANK":
      return (question.possibleAnswers || []).some(
        (possible) =>
          normalize(possible, question.caseSensitive) === normalize(answer, question.caseSensitive),
      );
    default:
      return false;
  }
}
export function gradeQuiz(quiz, answers = {}) {
  let score = 0;
  let totalPoints = 0;
  const graded = (quiz.questions || []).map((question) => {
    const answer = answers[question._id];
    const correct = isCorrect(question, answer);
    const pointsEarned = correct ? question.points || 0 : 0;
    score += pointsEarned;
    totalPoints += question.points || 0;
    return { questionId: question._id, answer: answer ?? null, correct, pointsEarned };
  });
  return { answers: graded, score, totalPoints };
}
