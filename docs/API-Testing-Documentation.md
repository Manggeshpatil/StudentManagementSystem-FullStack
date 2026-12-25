# API Testing Documentation

## 1. Introduction

This document describes the testing of REST APIs developed for the Student Management System using Spring Boot.

**Base URL:** `http://localhost:8080/api/students`

## 2. API Test Cases

| Test ID | HTTP Method | Endpoint | Test Scenario | Expected Result |
|---|---|---|---|---|
| API-01 | GET | /api/students | Retrieve all students | Student list returned |
| API-02 | GET | /api/students/101 | Search student by roll number | Student details returned |
| API-03 | POST | /api/students | Add a new student | Student added |
| API-04 | PUT | /api/students/101 | Update student details | Student updated |
| API-05 | DELETE | /api/students/101 | Delete student | Student deleted |

## 3. Additional Validation Tests

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| VAL-01 | Duplicate roll number | Duplicate record rejected |
| VAL-02 | Update roll number | New roll number saved |
| VAL-03 | Update with existing roll number | Duplicate rejected |
| VAL-04 | Search unavailable student | Appropriate not-found response |

## 4. Frontend Testing

- Student registration tested.
- Student search tested.
- Advanced search tested.
- Course filtering tested.
- Percentage filtering tested.
- Sorting tested.
- CSV Import tested.
- CSV Export tested.
- Print functionality tested.
- Delete confirmation tested.
- Dashboard count updates tested.
- Doughnut Chart updates tested.
- Bar Chart updates tested.
- Responsive mobile layout tested.

## 5. Database Testing

- MySQL connectivity verified.
- Student records retrieved successfully.
- Insert operation verified.
- Update operation verified.
- Delete operation verified.
- Database records checked after CRUD operations.

## 6. Testing Conclusion

The major CRUD operations, frontend features, database connectivity and dashboard functionality were tested during project development.

The application worked as expected in the tested scenarios.