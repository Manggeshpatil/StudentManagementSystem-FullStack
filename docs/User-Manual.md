# Student Management System – User Manual

## 1. Introduction

The Student Management System is a web application used to manage student information through a simple and user-friendly interface.

## 2. Starting the Application

1. Start the MySQL84 service.
2. Open the backend project folder.
3. Configure the DB_PASSWORD environment variable.
4. Run the Spring Boot application using:

```powershell
mvn spring-boot:run
```

5. Open the frontend `index.html` file in a web browser.

## 3. Dashboard

The Dashboard displays:

- Total Students
- Java Students
- Python Students
- Other Courses
- Course-wise Doughnut Chart
- Course-wise Bar Chart

Dashboard information updates when student records change.

## 4. Student Registration

1. Open the Student Registration section.
2. Enter Roll Number.
3. Enter Student Name.
4. Enter Course.
5. Enter Percentage.
6. Click the Add Student button.
7. Verify the success message and updated student record.

## 5. View Student Records

The Student Records table displays the available student information.

Users can view:
- Roll Number
- Student Name
- Course
- Percentage

## 6. Search Students

Users can search students using:

- Single Roll Number
- Multiple Roll Numbers
- Course Name
- Percentage Conditions

Use the Show All option to display all records again.

## 7. Sorting Student Records

Student records can be sorted by:

- Roll Number Ascending
- Roll Number Descending
- Name A-Z
- Name Z-A
- Percentage Low to High
- Percentage High to Low

## 8. Update Student

1. Find the student in the records table.
2. Select the Edit option.
3. Modify the required information.
4. Save the changes.
5. Verify the updated record.

The application supports updating the student's roll number as well.

## 9. Delete Student

1. Find the student record.
2. Select Delete.
3. Review the confirmation message.
4. Confirm the deletion.
5. Verify that the student record is removed.

## 10. CSV Import and Export

**CSV Import:**
- Select the CSV Import option.
- Choose the required CSV file.
- Import the student records.

**CSV Export:**
- Select CSV Export.
- Save the exported student records.

Use the application's expected CSV column format.

## 11. Print Student Records

Use the Print option to print the student information displayed by the application.

## 12. Important Notes

- Keep MySQL running while using the application.
- Keep the Spring Boot backend running.
- Avoid duplicate roll numbers.
- Enter valid student information.
- Do not share database passwords.

## 13. Conclusion

This application provides a simple way to register, search, update, delete and manage student records.