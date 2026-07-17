const Contact = require('../Models/contact')

class ContactController {


    static createContact = async (req, res) => {
        try {
            const { name, email, subject, message } = req.body;
            if (!name || !email || !subject || !message) {
                return res.status(400).json({
                    success: false,
                    message: "All fields are required"
                });
            }

            // Save data in database
            const result = await Contact.create({
                name,
                email,
                subject,
                message
            });

            res.status(201).json({
                success: true,
                message: "skill registered successfully",
                Contact: result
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

    static getAllContact = async (req, res) => {
        try {
            const contacts = await Contact.find();
            return res.status(200).json(contacts);
        }
        catch (error) {
             console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}


module.exports = ContactController