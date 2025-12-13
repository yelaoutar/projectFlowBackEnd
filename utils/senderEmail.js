import nodemailer from "nodemailer";

export const sendEmail = async ({ to, subject, body, html }) => {

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });


    const mailOptions = {
        from: `"Project Management" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html: html || `<div>
             <p>${body}</p>
             <br/>
             <p>– The Team</p>
           </div>`,
    };

    await transporter.sendMail(mailOptions);
};
