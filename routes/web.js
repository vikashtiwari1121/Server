const express= require('express')
const router= express.Router()
const auth=require('../middleware/auth')
const AdminController=require('../Controllers/adminController')
const ServiceController = require('../Controllers/serviceController')
const SkillController = require('../Controllers/skillController')
const ContactController = require('../Controllers/contactController')
const ProjectController = require('../Controllers/projectController')
const HeroController = require('../Controllers/heroController')
const TeacherController = require('../Controllers/teacherController')
const AboutController = require('../Controllers/aboutController')


//admin
router.post('/adminRegister',AdminController.register)
router.post("/admin/login", AdminController.login);
router.get("/admin/profile", auth, AdminController.getProfile);

router.put("/update-profile", auth, AdminController.updateProfile);

router.put("/change-password", auth, AdminController.changePassword);

router.get("/admin/logout", auth, AdminController.logout);


//services
router.post('/serviceRegister',ServiceController.createServices)
router.get('/getServices',ServiceController.getServices)
router.put('/updateService/:id',ServiceController.updateServices)
router.delete('/deleteService/:id',ServiceController.deleteService)

//skill
router.post('/createSkill',SkillController.createSkill)
router.get('/getAllSKill',SkillController.getAllSkill)
router.put('/updateSkill/:id',SkillController.updateSkill)
router.delete('/deleteSkill/:id',SkillController.deleteSkill)

//contact
router.post('/createContact',ContactController.createContact)
router.get('/getAllContact',ContactController.getAllContact)

//project routes
router.post('/createProject',ProjectController.createProject)
router.get("/getAllProjects", ProjectController.getAllProjects);
router.get("/getSingleProject/:id", ProjectController.getSingleProject);
router.put("/updateProject/:id", ProjectController.updateProject);
router.delete("/deleteProject/:id",ProjectController.deleteProject)

//hero routes
router.post("/createHero",HeroController.createHero);
router.get("/getAllHero", HeroController.getAllHero);
router.get("/getSingleHero/:id", HeroController.getSingleHero);
router.put("/updateHero/:id", HeroController.updateHero);
router.delete("/deleteHero/:id", HeroController.deleteHero);

//teacher routes
router.post("/createTeacher",TeacherController.createTeacher)
router.get('/getAllTeacher',TeacherController.getAllTeachers)
router.get('/getSingleTeacher/:id',TeacherController.getSingleTeacher)
router.put('/updateTeacher/:id',TeacherController.updateTeacher)
router.delete('/deleteTeacher/:id',TeacherController.deleteTeacher)

//about routes
router.post("/createAbout", AboutController.createAbout);
router.get("/about", AboutController.getAbout);
router.put("/updateAbout/:id", AboutController.updateAbout);
router.delete("/deleteAbout/:id", AboutController.deleteAbout);

module.exports=router;