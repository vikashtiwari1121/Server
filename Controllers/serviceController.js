const Service = require('../Models/services')

class ServiceController {

    static createServices = async (req, res) => {
        try {
            const { title, description, icon } = req.body;

            if (!title || !description || !icon) {
                return res.status(400).json({
                    success: false,
                    message: "All fields are required"
                });
            }

            // Save data in database
            const services = await Service.create({
                title,
                description,
                icon
            });

            res.status(201).json({
                success: true,
                message: "services registered successfully",
                services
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

    static getServices = async (req, res) => {
        try {
            const services = await Service.find();
            return res.status(200).json({
                success:true,
                services
            });

        }

        catch (error) {

            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    static updateServices = async (req, res) => {
        try {
            const { title, description, icon } = req.body;
            const serviceData = await Service.findById(req.params.id);
            if (!serviceData) {
                return res.status(404).json({ message: "Service not found" });
            }

            if (title) serviceData.title = title;
            if (description) serviceData.description = description;
            if (icon) serviceData.icon = icon;

            await serviceData.save();
            res.status(200).json({ message: "Service updated successfully", service: serviceData });

        }

        catch (error) {
            console.log(error);
            return res.status(500).json({ message: "server error" });
        }
    }

    static deleteService = async (req, res) => {
        try {
            const serviceData = await Service.findById(req.params.id);
            if (!serviceData) {
                return res.status(404).json({ message: "Service not found" });
            }

            await Service.findByIdAndDelete(req.params.id);

            res.status(200).json({ message: "Service deleted successfully" });
        }
        catch (error) {
            console.log(error);
            return res.status(500).json({ message: "server error" });
        }

    }

}

module.exports = ServiceController