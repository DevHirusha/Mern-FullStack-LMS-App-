import express from 'express'
import { addCourse, educatorDashBoardData, getEducatorCourses, getEnrolledStudentData, updateRoleToEducator } from '../controllers/educatorControllers.js'
import upload from '../configs/multer.js'
import { protectEducator } from '../middlewares/AuthMiddleware.js'


const educatorRouter = express.Router()

// Add Educator Route
educatorRouter.get('/update-role', updateRoleToEducator)
educatorRouter.post('/add-course', upload.single('image'), protectEducator, addCourse)
educatorRouter.get('/courses', protectEducator, getEducatorCourses)
educatorRouter.get('/dashboard', protectEducator, educatorDashBoardData)
educatorRouter.get('/enrolled-students', protectEducator, getEnrolledStudentData)

export default educatorRouter;