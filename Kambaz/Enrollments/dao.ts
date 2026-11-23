import { v4 as uuidv4 } from "uuid";
export default function EnrollmentsDao(db) {
  const isEnrolled = (userId, courseId) =>
    db.enrollments.some((e) => e.user === userId && e.course === courseId);
  const findEnrollmentsForUser = (userId) =>
    db.enrollments.filter((e) => e.user === userId);
  const enrollUserInCourse = (userId, courseId) => {
    if (isEnrolled(userId, courseId)) return;
    db.enrollments = [...db.enrollments, { _id: uuidv4(), user: userId, course: courseId }];
  };
  const unenrollUserFromCourse = (userId, courseId) => {
    db.enrollments = db.enrollments.filter(
      (e) => !(e.user === userId && e.course === courseId),
    );
  };
  const unenrollAllUsersFromCourse = (courseId) => {
    db.enrollments = db.enrollments.filter((e) => e.course !== courseId);
  };
  const findUsersForCourse = (courseId) =>
    db.users.filter((user) => isEnrolled(user._id, courseId));
  return {
    isEnrolled,
    findEnrollmentsForUser,
    enrollUserInCourse,
    unenrollUserFromCourse,
    unenrollAllUsersFromCourse,
    findUsersForCourse,
  };
}
