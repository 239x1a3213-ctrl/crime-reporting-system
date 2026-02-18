Crime Reporting System

Overview:

The Crime Reporting System is a full-stack web application developed using **React.js, Spring Boot, and MySQL** to digitize the traditional crime complaint process.  
This system enables users to submit crime complaints online, track complaint status, and securely store data in a centralized database.


 Features:
 
- User Registration & Login  
- Submit Crime Complaint  
- View Complaint Status  
- Admin Dashboard for Monitoring  
- REST API Integration  
- Responsive User Interface  


 Tech Stack:

 Frontend:
- React.js  
- Axios  
- React Router  
- CSS / Bootstrap  

 Backend:
- Spring Boot  
- Spring Data JPA  
- REST APIs  

Database:
- MySQL  

Tools:
- Postman  
- Git & GitHub  

---

System Architecture:
The application follows a **Client–Server Architecture**:

- React frontend communicates with Spring Boot backend using REST APIs  
- Backend processes requests and interacts with MySQL database  
- Database securely stores user and complaint data  

 Project Structure:

 crime-reporting-system/
│
├── backend/                          # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/crimereport/
│   │   │   │       ├── controller/   # REST Controllers
│   │   │   │       ├── service/      # Business Logic
│   │   │   │       ├── repository/   # JPA Repositories
│   │   │   │       ├── model/        # Entity Classes
│   │   │   │       └── CrimeReportingApplication.java
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── static/
│   └── pom.xml
│
├── frontend/                         # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/               # Reusable Components
│   │   ├── pages/                    # Page Components
│   │   ├── services/                 # API Calls (Axios)
│   │   ├── App.js
│   │   ├── index.js
│   │   └── styles/
│   └── package.json
│
└── database/                         # SQL Scripts (Optional)
    └── schema.sql



