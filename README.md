# Professional Student Management System

A Full Stack Student Management System built using Java, Spring Boot, MySQL, HTML, CSS and JavaScript.

## Technologies Used

- Java 21
- Spring Boot
- Spring Data JDBC
- MySQL 8.4
- HTML5
- CSS3
- JavaScript
- Maven
- VS Code

## Features

- Student Registration
- View All Students
- Search Student
- Advanced Search
- Multiple Roll Number Search
- Course-wise Search
- Percentage-wise Search
- Sort Student Records
- Update Student Details
- Update Roll Number
- Duplicate Roll Number Validation
- Delete Student
- CSV Import
- CSV Export
- Print Student Records
- Dynamic Dashboard
- Professional Responsive UI
- Animated Success and Error Messages

## Project Structure

- frontend - HTML, CSS and JavaScript
- backend - Java Spring Boot REST API
- database - Database scripts
- docs - Project documentation

## Backend Setup

1. Open the backend/student-management-api folder.
2. Configure MySQL credentials in application.properties.
3. Run the following command:

mvn spring-boot:run

Backend URL:

http://localhost:8080

## Frontend Setup

1. Open the frontend folder.
2. Open index.html in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Get All Students |
| GET | /api/students/{rollNo} | Get Student |
| POST | /api/students | Add Student |
| PUT | /api/students/{rollNo} | Update Student |
| DELETE | /api/students/{rollNo} | Delete Student |

## Database

Database Name: studentdb

Table Name: students

## Developer

Java Full Stack Developer Project

## 📸 Project Screenshots

### 1. Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### 2. Student Registration
![Student Registration](docs/screenshots/registration.png)

### 3. Advanced Search
![Advanced Search](docs/screenshots/student-records.Advance.search.png)

### 4. Sorting and Student Data Tools
![Sorting and Student Data Tools](docs/screenshots/Sort.Student.Student.Data.Tools.png)

### 5. Student Information Table
![Student Information Table](docs/screenshots/Student.information.table.png)

### 6. Edit Student
![Edit Student](docs/screenshots/edit.png)

### 7. Update Student
![Update Student](docs/screenshots/Update.png)

### 8. Cancel Operation
![Cancel Operation](docs/screenshots/cancel.png)

### 9. Delete Student
![Delete Student](docs/screenshots/Delete.png)

### 10. Advanced Dashboard Charts
![Advanced Dashboard Charts](docs/screenshots/Advanced-Dashboard-Charts.png.png)