const Skill = require('../Models/skill')

class SkillController {

    static createSkill = async (req, res) => {
        try {

            const { name, percentage, icon } = req.body;
            if (!name || !percentage || !icon) {
                return res.status(400).json({
                    success: false,
                    message: "All fields are required"
                });
            }

            // Save data in database
            const result = await Skill.create({
                name,
                percentage,
                icon
            });

            res.status(201).json({
                success: true,
                message: "skill registered successfully",
                Skill: result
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

    static getAllSkill = async (req, res) => {
        try {
            const skills = await Skill.find();
            return res.status(200).json(skills);
        }
        catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    static updateSkill = async (req, res) => {
        try {
            const { name, percentage, icon } = req.body;
            const skillData = await Skill.findById(req.params.id);
            if (!skillData) {
                return res.status(404).json({ message: "Skill not found" });
            }

            if (name) skillData.name = name;
            if (percentage) skillData.percentage = percentage;
            if (icon) skillData.icon = icon;

            await skillData.save();
            res.status(200).json({ message: "Skill updated successfully", skill: skillData });

        }
        catch (error) {
            console.log(error);
            return res.status(500).json({ message: "server error" });
        }
    }

    static deleteSkill = async (req, res) => {
        try {
            const skillData = await Skill.findById(req.params.id);
            if (!skillData) {
                return res.status(404).json({ message: "Service not found" });
            }

            await Skill.findByIdAndDelete(req.params.id);

            res.status(200).json({ message: "Skill deleted successfully" });
        }
        catch (error) {
            console.log(error);
            return res.status(500).json({ message: "server error" });
        }
    }
}

module.exports = SkillController