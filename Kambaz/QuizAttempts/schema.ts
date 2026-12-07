import mongoose from "mongoose";
const answerSchema = new mongoose.Schema(
  {
    questionId: String,
    // choice _id for multiple choice, boolean for true/false, text for fill in the blank
    answer: mongoose.Schema.Types.Mixed,
    correct: Boolean,
    pointsEarned: Number,
  },
  { _id: false },
);
const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    user: { type: String, ref: "UserModel" },
    course: String,
    attemptNumber: Number,
    answers: [answerSchema],
    score: Number,
    totalPoints: Number,
    submittedAt: { type: Date, default: Date.now },
  },
  { collection: "quizAttempts" },
);
export default attemptSchema;
