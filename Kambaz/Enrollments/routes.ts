import EnrollmentsDao from "./dao";
// Resolves "current" to the signed in user; returns null when nobody is signed in
const resolveUserId = (req, userId) => {
  if (userId !== "current") return userId;
  const currentUser = req.session["currentUser"];
  return currentUser ? currentUser._id : null;
};
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();
  const findEnrollmentsForUser = async (req, res) => {
    const userId = resolveUserId(req, req.params.userId);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    res.json(await dao.findEnrollmentsForUser(userId));
  };
  const enrollUserInCourse = async (req, res) => {
    const userId = resolveUserId(req, req.params.userId);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    await dao.enrollUserInCourse(userId, req.params.courseId);
    res.json(await dao.findEnrollmentsForUser(userId));
  };
  const unenrollUserFromCourse = async (req, res) => {
    const userId = resolveUserId(req, req.params.userId);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    await dao.unenrollUserFromCourse(userId, req.params.courseId);
    res.json(await dao.findEnrollmentsForUser(userId));
  };
  const findUsersForCourse = async (req, res) => {
    res.json(await dao.findUsersForCourse(req.params.courseId));
  };
  app.get("/api/users/:userId/enrollments", findEnrollmentsForUser);
  app.post("/api/users/:userId/courses/:courseId", enrollUserInCourse);
  app.delete("/api/users/:userId/courses/:courseId", unenrollUserFromCourse);
  app.get("/api/courses/:courseId/users", findUsersForCourse);
}
