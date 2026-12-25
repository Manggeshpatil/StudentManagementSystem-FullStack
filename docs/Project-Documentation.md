# Student Management System
## Professional Project Documentation

**Project Type:** Java Full Stack Web Application  
**Backend:** Java 21, Spring Boot  
**Frontend:** HTML5, CSS3, JavaScript  
**Database:** MySQL 8.4  
**Build Tool:** Maven

---

## 1. Project Introduction

The Student Management System is a full-stack web application developed to manage student records efficiently.

The application provides features such as student registration, searching, updating, deleting, sorting, CSV import/export, printing student records, and dashboard analytics.

The frontend communicates with the Spring Boot REST API, which interacts with the MySQL database.

## 2. Project Objectives

- To simplify student record management.
- To provide a user-friendly interface.
- To perform CRUD operations.
- To search and filter student records.
- To validate student information.
- To store student records securely in MySQL.
- To display dynamic dashboard information.
- To provide responsive UI for different screen sizes.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot | REST API development |
| Spring Data JDBC | Database operations |
| MySQL 8.4 | Data storage |
| HTML5 | Web page structure |
| CSS3 | UI design and styling |
| JavaScript | Frontend functionality |
| Chart.js | Dashboard charts |
| Maven | Dependency and build management |
| Git & GitHub | Version control |

## 4. System Architecture

The application follows a three-layer architecture.

1. Presentation Layer – HTML, CSS and JavaScript.
2. Application Layer – Spring Boot Controller, Service and Repository.
3. Database Layer – MySQL Database.

### Application Flow

User → Frontend → REST API → Controller → Service → Repository / JDBC → MySQL Database

The response returns from the backend to the frontend and is displayed to the user.

## 5. Project Modules

### 5.1 Student Registration
- Add new student records.
- Validate required information.
- Prevent duplicate roll numbers.

### 5.2 Student Records
- Display all students.
- Search by roll number.
- Search by multiple roll numbers.
- Filter by course.
- Filter by percentage.

### 5.3 Student Update
- Update student details.
- Update roll number.
- Validate duplicate roll numbers.

### 5.4 Student Delete
- Delete student records.
- Display delete confirmation.
- Show success or error messages.

### 5.5 Dashboard
- Total students count.
- Java students count.
- Python students count.
- Other courses count.
- Course-wise Doughnut Chart.
- Course-wise Bar Chart.

### 5.6 Data Management
- CSV Import.
- CSV Export.
- Print student records.
- Sorting student records.

## 6. Database Design

**Database Name:** studentdb  
**Table Name:** students

### Students Table

| Column | Data Type | Constraint |
|---|---|---|
| roll_no | INT | Primary Key |
| student_name | VARCHAR(100) | Student Name |
| course | VARCHAR(100) | Course |
| percentage | DECIMAL(5,2) | Percentage |

### Sample SQL

```sql
CREATE DATABASE studentdb;

USE studentdb;

CREATE TABLE students (
    roll_no INT PRIMARY KEY,
    student_name VARCHAR(100),
    course VARCHAR(100),
    percentage DECIMAL(5,2)
);
```

## 7. REST API Documentation

**Base URL:** http://localhost:8080/api/students

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/{rollNo} | Get student by roll number |
| POST | /api/students | Add student |
| PUT | /api/students/{rollNo} | Update student |
| DELETE | /api/students/{rollNo} | Delete student |

### Sample JSON Request

```json
{
  "rollNo": 101,
  "studentName": "Mangesh",
  "course": "Java Full Stack",
  "percentage": 72.50
}
```

## 8. Backend Configuration

Database configuration is maintained in:

`backend/student-management-api/src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/studentdb
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
```

The database password is supplied through the DB_PASSWORD environment variable. Do not commit actual passwords to GitHub.

## 9. Project Execution Steps

### Prerequisites
- JDK 21
- MySQL Server 8.4
- Maven
- Web Browser
- Visual Studio Code

### Step 1: Start MySQL
Ensure the MySQL84 service is running.

### Step 2: Configure Database Password

Open PowerShell and set the password locally:

```powershell
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
```

Replace the placeholder with your actual MySQL password. Do not share it.

### Step 3: Start Backend

Open the backend project folder:

`backend/student-management-api`

Run:

```powershell
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### Step 4: Start Frontend

Open the `frontend` folder and launch `index.html` in a web browser.

### Step 5: Test API

Open:

`http://localhost:8080/api/students`

The API should return student records in JSON format.

## 10. Testing Documentation

The following application features have been tested during project development:

- Student registration.
- Display all student records.
- Search student by roll number.
- Advanced search and filtering.
- Update student details.
- Update roll number.
- Duplicate roll number validation.
- Delete student.
- CSV import and export.
- Print student records.
- Dashboard count updates.
- Doughnut and Bar Chart updates.
- Responsive mobile layout.
- MySQL database connectivity.

## 11. Frontend and Backend Communication

The frontend uses JavaScript Fetch API to communicate with the backend REST endpoints.

- GET requests retrieve student records.
- POST requests add new students.
- PUT requests update existing students.
- DELETE requests remove student records.

The backend processes requests and communicates with MySQL.

## 12. Project Screenshots

Screenshots are available in:

`docs/screenshots/`

The README.md file displays the application screenshots.

## 13. Future Enhancements

Possible future improvements include:

- User authentication and authorization.
- Admin dashboard.
- Role-based access control.
- Pagination.
- Advanced reporting.
- Cloud deployment.
- Automated testing.

## 14. Conclusion

The Student Management System demonstrates practical implementation of Java Full Stack Development using Spring Boot, MySQL, HTML, CSS and JavaScript.

The project provides hands-on experience with REST API development, database connectivity, CRUD operations, frontend integration, validation, data management and GitHub version control.

---

**Project:** Professional Student Management System  
**Category:** Java Full Stack Development  
**Repository:** https://github.com/Manggeshpatil/StudentManagementSystem-FullStack