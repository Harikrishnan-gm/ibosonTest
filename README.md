Mini E-Commerce Platform
This project is a modular, full-stack e-commerce application built as part of a technical evaluation. It features a secure Node.js backend and a modern Angular frontend, 
prioritizing clean architecture and role-based access control.

Tech Stack

Backend: Node.js & Express.js 


Frontend: Angular (Standalone Components) 


Database: MongoDB via Mongoose 


Security: JWT Authentication & Bcrypt password hashing 

Quick Start
1. Backend Setup
Bash
cd backend
npm install
# Create a .env file (see Environment Variables below)
npm start
2. Frontend Setup
Bash
cd frontend
ng serve

Access the app at http://localhost:4200. 

🔑 Environment Variables
Create a .env file in the /backend directory with the following:

PORT: Server port (e.g., 3000)

ConnectionString: Your MongoDB connection string

jwtSecretKey: A secure string for token signing


 Project Highlights

Clean Architecture: Modular folder structure separating controllers, services, and models.


RBAC: Distinct permissions for user and admin roles.--not implemented



Responsive UI: Fully mobile-friendly design using bootstrap


Focus: Prioritized a stable Auth flow and Order system over "Bonus" features like Refresh Tokens.
+1


Validation: Implemented strict schema validation using Joi/Zod to ensure "Production-Ready" data.
+1
