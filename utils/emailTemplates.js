
export const getInvitationEmail = ({ projectName, senderName, acceptLink }) => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Invitation to ${projectName}</title>
    <style>
        /* Reset and Base Styles */
        body { margin: 0; padding: 0; background-color: #f6f9fc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; -webkit-font-smoothing: antialiased; }
        table { border-collapse: collapse; width: 100%; }
        
        /* Container */
        .wrapper { width: 100%; table-layout: fixed; background-color: #f6f9fc; padding-bottom: 40px; }
        .main-content { background-color: #ffffff; margin: 0 auto; max-width: 600px; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
        
        /* Header */
        .header { padding: 40px 0 24px 0; text-align: center; border-bottom: 1px solid #f0f0f0; }
        
        /* Body */
        .body-content { padding: 40px 48px; text-align: left; color: #32325d; }
        .heading { font-size: 24px; font-weight: 600; margin: 0 0 24px 0; color: #1a1f36; }
        .text { font-size: 16px; line-height: 26px; margin: 0 0 24px 0; color: #525f7f; }
        .emphasis { font-weight: 600; color: #1a1f36; }
        
        /* Project Card */
        .project-card { background-color: #f7fafc; border: 1px solid #e3e8ee; border-radius: 6px; padding: 20px; margin-bottom: 32px; }
        .card-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #edf2f7; }
        .card-row:last-child { border-bottom: none; }
        .card-label { font-size: 14px; color: #8898aa; font-weight: 500; }
        .card-value { font-size: 14px; color: #32325d; font-weight: 600; }
        
        /* Button */
        .btn-container { text-align: center; margin: 32px 0; }
        .btn { display: inline-block; background-color: #2b7cee; color: #ffffff !important; font-size: 16px; font-weight: 600; text-decoration: none; padding: 14px 32px; border-radius: 6px; transition: background-color 0.2s; box-shadow: 0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08); }
        .btn:hover { background-color: #1a65d6; }
        
        /* Footer */
        .footer { padding-top: 24px; text-align: center; font-size: 12px; color: #8898aa; }
        .footer a { color: #8898aa; text-decoration: none; margin: 0 8px; }
        .footer a:hover { color: #32325d; }
        
        /* Mobile */
        @media only screen and (max-width: 600px) {
            .body-content { padding: 32px 24px; }
            .main-content { border-radius: 0; }
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <table role="presentation">
            <tr>
                <td align="center" style="padding-top: 40px; padding-bottom: 20px;">
                    <!-- Logo Section - Using explicit pixel dimensions and block display -->
                    <div style="margin-bottom: 10px;">
                        <img src="https://uvmzdxioxrgsnvdkiihz.supabase.co/storage/v1/object/public/uploads/imageTitle/header.png" alt="ProjectFlow Logo" style="width: 70px; height: 70px;">
                    </div>
                    <div style="font-family: 'Inter', sans-serif; font-size: 20px; font-weight: 700; color: #1a1f36; letter-spacing: -0.5px;">ProjectFlow</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <div class="main-content">
                        <div class="body-content">
                            <h1 class="heading">You've been invited to collaborate</h1>
                            <p class="text">
                                <span class="emphasis">${senderName}</span> has invited you to join the project <span class="emphasis">${projectName}</span> on ProjectFlow.
                            </p>
                            
                            <div class="project-card">
                                <div class="card-row">
                                    <span class="card-label">Project Name: </span>
                                    <span class="card-value">${projectName}</span>
                                </div>
                                <div class="card-row">
                                    <span class="card-label">Invited By: </span>
                                    <span class="card-value">${senderName}</span>
                                </div>
                                <div class="card-row">
                                    <span class="card-label">Role: </span>
                                    <span class="card-value">Collaborator</span>
                                </div>
                            </div>

                            <div class="btn-container">
                                <a href="${acceptLink}" class="btn" style="color: #ffffff !important;">Accept Invitation</a>
                            </div>
                            
                            
                        </div>
                    </div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <div class="footer">
                        <p>&copy; 2025 ProjectFlow. All rights reserved.</p>
                        <p>
                            <a href="#">Privacy</a> &bull; <a href="#">Terms</a> &bull; <a href="#">Support</a>
                        </p>
                    </div>
                </td>
            </tr>
        </table>
    </div>
</body>
</html>
    `;
};

export const getInvitationAcceptedEmail = ({ projectName, joinDate, dashboardLink }) => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to ${projectName}</title>
    <style>
        /* Reset and Base Styles */
        body { margin: 0; padding: 0; background-color: #f6f9fc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; -webkit-font-smoothing: antialiased; }
        table { border-collapse: collapse; width: 100%; }
        
        /* Container */
        .wrapper { width: 100%; table-layout: fixed; background-color: #f6f9fc; padding-bottom: 40px; }
        .main-content { background-color: #ffffff; margin: 0 auto; max-width: 600px; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
        
        /* Body */
        .body-content { padding: 40px 48px; text-align: left; color: #32325d; }
        .heading { font-size: 24px; font-weight: 600; margin: 0 0 24px 0; color: #1a1f36; }
        .text { font-size: 16px; line-height: 26px; margin: 0 0 24px 0; color: #525f7f; }
        .emphasis { font-weight: 600; color: #1a1f36; }
        
        /* Project Card */
        .project-card { background-color: #f7fafc; border: 1px solid #e3e8ee; border-radius: 6px; padding: 20px; margin-bottom: 32px; }
        .card-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #edf2f7; }
        .card-row:last-child { border-bottom: none; }
        .card-label { font-size: 14px; color: #8898aa; font-weight: 500; }
        .card-value { font-size: 14px; color: #32325d; font-weight: 600; }
        
        /* Button */
        .btn-container { text-align: center; margin: 32px 0; }
        .btn { display: inline-block; background-color: #2b7cee; color: #ffffff !important; font-size: 16px; font-weight: 600; text-decoration: none; padding: 14px 32px; border-radius: 6px; transition: background-color 0.2s; box-shadow: 0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08); }
        .btn:hover { background-color: #1a65d6; }
        
        /* Footer */
        .footer { padding-top: 24px; text-align: center; font-size: 12px; color: #8898aa; }
        .footer a { color: #8898aa; text-decoration: none; margin: 0 8px; }
        .footer a:hover { color: #32325d; }
        
        /* Mobile */
        @media only screen and (max-width: 600px) {
            .body-content { padding: 32px 24px; }
            .main-content { border-radius: 0; }
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <table role="presentation">
            <tr>
                <td align="center" style="padding-top: 40px; padding-bottom: 20px;">
                    <!-- Logo Section -->
                    <div style="margin-bottom: 10px;">
                        <img src="https://uvmzdxioxrgsnvdkiihz.supabase.co/storage/v1/object/public/uploads/imageTitle/header.png" alt="ProjectFlow Logo" style="width: 70px; height: 70px;">
                    </div>
                    <div style="font-family: 'Inter', sans-serif; font-size: 20px; font-weight: 700; color: #1a1f36; letter-spacing: -0.5px;">ProjectFlow</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <div class="main-content">
                        <div class="body-content">
                            <h1 class="heading">Welcome to the team!</h1>
                            <p class="text">
                                You have successfully joined <span class="emphasis">${projectName}</span>. We're excited to have you on board.
                            </p>
                            
                            <div class="project-card">
                                <div class="card-row">
                                    <span class="card-label">Project Name: </span>
                                    <span class="card-value">${projectName}</span>
                                </div>
                                <div class="card-row">
                                    <span class="card-label">Role: </span>
                                    <span class="card-value">Collaborator</span>
                                </div>
                                <div class="card-row">
                                    <span class="card-label">Joined On: </span>
                                    <span class="card-value">${joinDate}</span>
                                </div>
                            </div>

                            <div class="btn-container">
                                <a href="${dashboardLink}" class="btn" style="color: #ffffff !important;">Go to Dashboard</a>
                            </div>
                            
                            
                        </div>
                    </div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <div class="footer">
                        <p>&copy; 2025 ProjectFlow. All rights reserved.</p>
                        <p>
                            <a href="#">Privacy</a> &bull; <a href="#">Terms</a> &bull; <a href="#">Support</a>
                        </p>
                    </div>
                </td>
            </tr>
        </table>
    </div>
</body>
</html>
    `;
};
