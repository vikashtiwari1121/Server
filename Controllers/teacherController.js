const Teacher = require('../Models/teacher')
const cloudinary = require('cloudinary').v2;
const fs = require("fs");

//Cloudinary config
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECERET,
});

class TeacherController {
    static createTeacher = async (req, res) => {
        try {
            const { name, age } = req.body;
            if (!name || !age) {
                return res.status(400).json({
                    success: false,
                    message: "All fields are required"
                });
            }

            if (!req.files || !req.files.image) {
                return res.status(400).json({
                    success: false,
                    message: "Image is required"
                });
            }


            const file = req.files.image;
            const result = await cloudinary.uploader.upload(file.tempFilePath, {
                folder: "projects"
            });
            console.log(result)

            const teacher = await Teacher.create({
                name,
                age,
                image: result.secure_url,
                public_id: result.public_id
            })

            if (!teacher) {
                return res.status(400).json({
                    success: false,
                    message: "teacher not created"
                });


            }

            return res.status(201).json({
                success: true,
                message: "teacher created successfully",
                teacher
            });

        }
        catch (error) {
            console.log(error);
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    static getAllTeachers = async (req, res) => {
        try {
            const teachers = await Teacher.find().sort({ createdAt: -1 });
            if (!teachers) {
                return res.status(404).json({
                    success: false,
                    message: "No projects found"
                });
            }
            return res.status(200).json({
                success: true,
                message: "Teacher fetched successfully",
                teachers
            });

        }
        catch (error) {
            console.log(error);
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    static getSingleTeacher = async (req, res) => {
        try {
            const { id } = req.params;
            const teacher = await Teacher.findById(id);
            if (!teacher) {
                return res.status(404).json({
                    success: false,
                    message: "No teacher found"
                });
            }
            return res.status(200).json({
                success: true,
                message: "Teacher fetched successfully",
                teacher
            });
        }
        catch (error) {
            console.log(error);
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    static updateTeacher = async (req, res) => {
        try {
            const { id } = req.params;

            const {
                name,
                age
            } = req.body;

            const teacher = await Teacher.findById(id);

            if (!teacher) {
                return res.status(404).json({
                    success: false,
                    message: "Teacher not found"
                });
            }

            // Image Update
            if (req.files && req.files.image) {

                if (teacher.public_id) {
                    await cloudinary.uploader.destroy(
                        teacher.public_id
                    );
                }

                const imageFile = req.files.image;

                const uploadResult =
                    await cloudinary.uploader.upload(
                        imageFile.tempFilePath,
                        {
                            folder: "teacher"
                        }
                    );

                fs.unlinkSync(imageFile.tempFilePath);

                teacher.image = uploadResult.secure_url;
                teacher.public_id = uploadResult.public_id;
            }

            teacher.name = name || teacher.name;

            teacher.age = age || teacher.age;



            await teacher.save();

            res.status(200).json({
                success: true,
                message: "Teacher updated successfully",
                teacher
            });


        }
        catch (error) {
            console.log(error);

            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    static deleteTeacher = async (req, res) => {
        try {
            const { id } = req.params
            const teacher = await Teacher.findById(id)

            if (!teacher) {
                return res.status(404).json({
                    success: false,
                    message: 'Teacher not found'
                })
            }

            await cloudinary.uploader.destroy(teacher.public_id)
            await teacher.deleteOne()

            res.json({
                success: true,
                message: 'Teacher deleted successfully'
            })
        }
        catch (error) {

        }
    }
}


module.exports = TeacherController