// Common Animated Message Popup

function showMessage(title, message, type = "success") {

    const modal = document.getElementById("messageModal");
    const icon = document.getElementById("messageIcon");

    document.getElementById("messageTitle").textContent = title;
    document.getElementById("messageText").textContent = message;

    const styles = {
        success: {
            icon: "✓",
            color: "#16a34a"
        },
        error: {
            icon: "✕",
            color: "#dc2626"
        },
        warning: {
            icon: "!",
            color: "#f59e0b"
        },
        info: {
            icon: "i",
            color: "#2563eb"
        }
    };

    const selectedStyle = styles[type] || styles.success;

    icon.textContent = selectedStyle.icon;
    icon.style.background = selectedStyle.color;

    modal.style.display = "flex";
}

// Close Popup

document.getElementById("messageOkBtn").addEventListener("click", function() {
    document.getElementById("messageModal").style.display = "none";
});

let editingRollNo = null;
let allStudents = [];


// Load Dynamic Course Names in Search Dropdown
function populateCourseFilter() {

    const courseDropdown = document.getElementById("searchCourse");

    const selectedCourse = courseDropdown.value;

    // Get unique course names from database records
    const courses = [
        ...new Set(
            allStudents
                .map(student => student.course.trim())
                .filter(course => course !== "")
        )
    ].sort((a, b) => a.localeCompare(b));

    // Reset dropdown
    courseDropdown.innerHTML = '<option value="">All Courses</option>';

    // Add available courses automatically
    courses.forEach(course => {

        const option = document.createElement("option");

        option.value = course;
        option.textContent = course;

        courseDropdown.appendChild(option);

    });

    // Preserve previous selection if still available
    if (courses.includes(selectedCourse)) {
        courseDropdown.value = selectedCourse;
    }
}


let selectedRollNo = null;
const API_URL = "http://localhost:8080/api/students";

const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");


// Dashboard Number Animation
function animateCounter(element, targetValue) {

    let currentValue = 0;
    const duration = 800;
    const increment = Math.max(1, Math.ceil(targetValue / (duration / 20)));

    const timer = setInterval(() => {

        currentValue += increment;

        if (currentValue >= targetValue) {
            currentValue = targetValue;
            clearInterval(timer);
        }

        element.textContent = currentValue;

    }, 20);
}


// Load Students from Database
async function loadStudents() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const students = await response.json();
        allStudents = students;
        populateCourseFilter();

        // Update Course-wise Pie Chart
        updateCoursePieChart(students);

        // Update Course-wise Bar Chart
        updateCourseBarChart(students);
 
        // Update Dashboard Counts
        document.getElementById("totalStudents").textContent =
            students.length;
        //// Other Courses Count
        document.getElementById("javaStudents").textContent =
            students.filter(student =>
                student.course.toLowerCase().includes("java")
            ).length;
        // Python Students Count
        document.getElementById("pythonStudents").textContent =
            students.filter(student =>
                student.course.toLowerCase().includes("python")
            ).length;
        // Other Courses Count
        document.getElementById("otherStudents").textContent =
            students.filter(student =>
                !student.course.toLowerCase().includes("java") && !student.course.toLowerCase().includes("python")
            ).length;

        // Display Students in Table
        studentTableBody.innerHTML = "";

        students.forEach(student => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${student.rollNo}</td>
                <td>${student.studentName}</td>
                <td>${student.course}</td>
                <td>${student.percentage}</td>
                <td>
                    <button onclick="editStudent(${student.rollNo})">
                        Edit
                    </button>

                    <button onclick="deleteStudent(${student.rollNo})">
                        Delete
                    </button>
                </td>
            `;

            studentTableBody.appendChild(row);
        });

    } catch (error) {
        alert("Backend Connection Error: " + error.message);
    }
}

// Student Form Validation
function validateStudent(student) {

    if (!Number.isInteger(student.rollNo) || student.rollNo <= 0) {
        showMessage("Invalid Roll Number!", "Please Enter a Valid Positive Roll Number!", "warning");
        return false;
    }

    if (!/^[A-Za-z ]+$/.test(student.studentName.trim())) {
       showMessage("Invalid Name!", "Student Name should contain only letters and spaces!", "warning");
        return false;
    }

    if (student.course.trim() === "") {
        showMessage("Course Required!", "Please Enter Course Name!", "warning");
        return false;
    }

    if (
        student.percentage < 0 ||
        student.percentage > 100 ||
        !Number.isFinite(student.percentage)
    ) {
        showMessage("Invalid Percentage!", "Percentage must be between 0 and 100!", "warning");
        return false;
    }

    return true;
}

// Add Student
// Add / Update Student
studentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const student = {
        rollNo: Number(document.getElementById("rollNo").value),
        studentName: document.getElementById("studentName").value,
        course: document.getElementById("course").value,
        percentage: Number(document.getElementById("percentage").value)
    };

        // Validate Student Details
    if (!validateStudent(student)) {
        return;
    }

    try {

        let response;

        if (editingRollNo === null) {
        
            document.getElementById("rollNo").readOnly = false;
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            });

        } else {

            response = await fetch(`${API_URL}/${editingRollNo}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            });

        }

        if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(errorMessage || "Student could not be saved");
        }

        if (editingRollNo === null) {
            showMessage("Success!", "Student Added Successfully!", "success");
        } else {
            showMessage("Success!", "Student Updated Successfully!", "success");
        }

        editingRollNo = null;
        studentForm.reset();
        studentForm.querySelector("button[type='submit']").textContent = "Add Student";
        studentForm.querySelector("button").classList.remove("update-mode");
        document.getElementById("formTitle").textContent = "Student Registration"; 
        document.getElementById("cancelUpdateBtn").style.display = "none";
         
        await loadStudents();

// Newly registered student display
const newRow = [...document.querySelectorAll("#studentTableBody tr")]
    .find(row => row.cells[0].textContent.trim() == student.rollNo);

if (newRow) {
    newRow.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    newRow.style.backgroundColor = "#d1fae5";

    setTimeout(() => {
        newRow.style.backgroundColor = "";
    }, 2500);
}
    } catch (error) {
    showMessage("Error!", error.message, "error");
}
});


// Edit Student
async function editStudent(rollNo) {

    const response = await fetch(`${API_URL}/${rollNo}`);

    if (!response.ok) {
        alert("Student Not Found!");
        return;
    }

    const student = await response.json();
    // Highlight selected student row
const rows = document.querySelectorAll("#studentTableBody tr");

rows.forEach(row => {
    if (row.cells[0].textContent.trim() == rollNo) {

        row.style.setProperty(
            "background-color",
            "#d1fae5",
            "important"
        );

        row.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
});

    editingRollNo = rollNo;

    document.getElementById("rollNo").value = student.rollNo;
    document.getElementById("rollNo").readOnly = false;
    document.getElementById("studentName").value = student.studentName;
    document.getElementById("course").value = student.course;
    document.getElementById("percentage").value = student.percentage;

    studentForm.querySelector("button[type='submit']").textContent = "Update Student";
    studentForm.querySelector("button[type='submit']").classList.add("update-mode");
    document.getElementById("cancelUpdateBtn").addEventListener("click", resetStudentForm);;
    document.getElementById("cancelUpdateBtn").style.display = "block";
    document.getElementById("formTitle").textContent = "Update Student";
    studentForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    showMessage("Edit Student!","Student Details Loaded Successfully. You can now update the information.","info");
}

// Open Delete Confirmation Popup
function deleteStudent(rollNo) {

    selectedRollNo = rollNo;

    document.getElementById("deleteModal").style.display = "flex";
}

// Cancel Delete
document.getElementById("cancelDeleteBtn").addEventListener("click", function() {

    document.getElementById("deleteModal").style.display = "none";

    selectedRollNo = null;
});


// Confirm Delete
document.getElementById("confirmDeleteBtn").addEventListener("click", async function() {

    if (selectedRollNo === null) return;

    try {

        const response = await fetch(`${API_URL}/${selectedRollNo}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Student could not be deleted");
        }

            await loadStudents();

    // Hide Confirmation Message
            document.getElementById("deleteModal").style.display = "none";

            selectedRollNo = null;
    // Show Success Message
            showMessage("Success!","Student Deleted Successfully!","success" );

    } catch (error) {
        alert(error.message);
    }
});

// Success Popup OK Button
document.getElementById("successOkBtn").addEventListener("click", function() {

    document.getElementById("deleteModal").style.display = "none";

    document.getElementById("deleteSuccessMessage").style.display = "none";

    document.querySelector(".modal-content > h2").style.display = "block";
    document.querySelector(".modal-content > p").style.display = "block";
    document.querySelector(".modal-buttons").style.display = "flex";

});

// Search Student
async function searchStudent() {

    const rollNo = document.getElementById("searchRollNo").value.trim();

    // Empty Roll Number Validation
    if (rollNo === "") {
        showMessage(
            "Required!",
            "Please Enter Roll Number!",
            "warning"
        );
        return;
    }

    // Positive Roll Number Validation
    if (!Number.isInteger(Number(rollNo)) || Number(rollNo) <= 0) {
        showMessage(
            "Invalid Roll Number!",
            "Please Enter a Valid Roll Number!",
            "warning"
        );
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${rollNo}`);

        if (!response.ok) {
            showMessage(
                "Not Found!",
                "Student Record Not Found!",
                "error"
            );
            return;
        }

        const student = await response.json();
        
        // Display Search Result Counter
        const resultCounter = document.getElementById("searchResultCount");

        resultCounter.textContent = "Search Result: 1 Student Found";
        resultCounter.style.display = "block";
       
        // Clear Existing Records
        studentTableBody.innerHTML = "";

        // Create Student Row
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.rollNo}</td>
            <td>${student.studentName}</td>
            <td>${student.course}</td>
            <td>${student.percentage}</td>
            <td>
                <button onclick="editStudent(${student.rollNo})">
                    Edit
                </button>

                <button onclick="deleteStudent(${student.rollNo})">
                    Delete
                </button>
            </td>
        `;

        studentTableBody.appendChild(row);

        // Green Highlight
        row.style.setProperty(
            "background-color",
            "#d1fae5",
            "important"
        );

        // Smooth Scroll
        row.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        // Remove Highlight
        setTimeout(() => {
            row.style.backgroundColor = "";
        }, 2500);

        showMessage(
            "Search Successful!",
            "Student Record Found Successfully!",
            "success"
        );

    } catch (error) {

        showMessage(
            "Search Error!",
            error.message,
            "error"
        );
    }
}

// Sort Students
function sortStudents() {

    const sortValue = document.getElementById("sortStudents").value;

    if (sortValue === "") {
        loadStudents();
        return;
    }

    const sortedStudents = [...allStudents];

    sortedStudents.sort((a, b) => {

        switch (sortValue) {

            case "rollNoAsc":
                return a.rollNo - b.rollNo;

            case "rollNoDesc":
                return b.rollNo - a.rollNo;

            case "nameAsc":
                return a.studentName.localeCompare(b.studentName);

            case "nameDesc":
                return b.studentName.localeCompare(a.studentName);

            case "percentageAsc":
                return a.percentage - b.percentage;

            case "percentageDesc":
                return b.percentage - a.percentage;
        }
    });

    studentTableBody.innerHTML = "";

    sortedStudents.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.rollNo}</td>
            <td>${student.studentName}</td>
            <td>${student.course}</td>
            <td>${student.percentage}</td>
            <td>
                <button onclick="editStudent(${student.rollNo})">Edit</button>
                <button onclick="deleteStudent(${student.rollNo})">Delete</button>
            </td>
        `;

        studentTableBody.appendChild(row);
    });
}


// Export Students to CSV
function exportStudents() {

    if (allStudents.length === 0) {

        showMessage(
            "No Students!",
            "No Students Available to Export!",
            "warning"
        );

        return;
    }

    let csvContent = "Roll No,Student Name,Course,Percentage\n";

    allStudents.forEach(student => {

        csvContent +=
            `${student.rollNo},"${student.studentName}","${student.course}",${student.percentage}\n`;

    });

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");

    const url = URL.createObjectURL(blob);

    link.setAttribute("href", url);
    link.setAttribute("download", "Students.csv");

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    showMessage(
        "Export Successful!",
        "Students CSV Exported Successfully!",
        "success"
    );
}


// Import Students from CSV
async function importStudents(event) {

    const file = event.target.files[0];

    if (!file) {
        showMessage(
            "No File Selected!",
            "Please Choose a CSV File to Import!",
            "warning"
        );
        return;
    }

    try {

        if (!file.name.toLowerCase().endsWith(".csv")) {
            showMessage(
                "Invalid File!",
                "Please Select a Valid CSV File!",
                "warning"
            );

            event.target.value = "";
            return;
        }

        const text = await file.text();

        const rows = text.trim().split(/\r?\n/);

        let successCount = 0;
        let skippedCount = 0;

        for (let i = 1; i < rows.length; i++) {

            const columns = rows[i].match(/("(?:[^"]|"")*"|[^,]*)(,|$)/g);

            if (!columns || columns.length < 4) {
                skippedCount++;
                continue;
            }

            const values = columns
                .slice(0, 4)
                .map(value => value.replace(/,$/, "").trim().replace(/^"|"$/g, "").replace(/""/g, '"'));

            const student = {
                rollNo: Number(values[0]),
                studentName: values[1],
                course: values[2],
                percentage: Number(values[3])
            };

            if (
                !Number.isInteger(student.rollNo) ||
                student.rollNo <= 0 ||
                !student.studentName ||
                !student.course ||
                !Number.isFinite(student.percentage) ||
                student.percentage < 0 ||
                student.percentage > 100
            ) {
                skippedCount++;
                continue;
            }

            try {

                const response = await fetch(API_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(student)
                });

                if (response.ok) {
                    successCount++;
                } else {
                    skippedCount++;
                }

            } catch (error) {
                skippedCount++;
            }
        }

        event.target.value = "";

        await loadStudents();

        showMessage(
            "Import Completed!",
            "Added: " + successCount +
            " | Skipped: " + skippedCount,
            successCount > 0 ? "success" : "warning"
        );

    } catch (error) {

        event.target.value = "";

        showMessage(
            "Import Failed!",
            "CSV Import Error: " + error.message,
    "error");
    }
}

// Cancel Student Update
function resetStudentForm() {

    editingRollNo = null;

    studentForm.reset();

    document.getElementById("rollNo").readOnly = false;

    document.getElementById("formTitle").textContent = "Student Registration";

    const submitButton = studentForm.querySelector("button[type='submit']");

    submitButton.textContent = "Add Student";
    submitButton.classList.remove("update-mode");

    document.getElementById("cancelUpdateBtn").style.display = "none";

        showMessage(
        "Cancelled!",
        "Student Update Cancelled Successfully!",
        "info"
    );
}

// Advanced Search Students
async function advancedSearchStudents() {

   const rollInput = document.getElementById("searchRollNo").value.trim();
const course = document.getElementById("searchCourse").value;
const condition = document.getElementById("percentageCondition").value;
const percentage = document.getElementById("searchPercentage").value;

let filteredStudents = [...allStudents];

// Filter by Single or Multiple Roll Numbers
if (rollInput !== "") {
    const rollNumbers = rollInput
        .split(",")
        .map(value => value.trim())
        .filter(value => value !== "")
        .map(Number);

    filteredStudents = filteredStudents.filter(student =>
        rollNumbers.includes(Number(student.rollNo))
    );
}

    // Filter by Course
    if (course !== "") {
        filteredStudents = filteredStudents.filter(student =>
            student.course.toLowerCase() === course.toLowerCase()
        );
    }

    // Filter by Percentage
    if (condition !== "" && percentage !== "") {

        const value = Number(percentage);

        filteredStudents = filteredStudents.filter(student => {

            if (condition === "exact") {
                return Number(student.percentage) === value;
            }

            if (condition === "above") {
                return Number(student.percentage) > value;
            }

            if (condition === "below") {
                return Number(student.percentage) < value;
            }

            return true;
        });
    }

    // Display Search Results
    studentTableBody.innerHTML = "";

    filteredStudents.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.rollNo}</td>
            <td>${student.studentName}</td>
            <td>${student.course}</td>
            <td>${student.percentage}</td>
            <td>
                <button onclick="editStudent(${student.rollNo})">Edit</button>
                <button onclick="deleteStudent(${student.rollNo})">Delete</button>
            </td>
        `;

        studentTableBody.appendChild(row);
    });

    const resultCounter = document.getElementById("searchResultCount");
    resultCounter.textContent =
        `Search Result: ${filteredStudents.length} Students Found`;
    resultCounter.style.display = "block";
// Automatically Scroll to Student Records Table
document.querySelector(".table-scroll").scrollIntoView({
    behavior: "smooth",
    block: "start"
});
    if (filteredStudents.length === 0) {
        showMessage("No Records Found!", "No students match your search filters.", "warning");
    } else {
        showMessage("Search Successful!", `${filteredStudents.length} Students Found!`, "success");
    }

    // Automatically Clear Search Filters
document.getElementById("searchRollNo").value = "";
document.getElementById("searchCourse").value = "";
document.getElementById("percentageCondition").value = "";
document.getElementById("searchPercentage").value = "";
}



// Show All Students
async function showAllStudents() {

    const resultCounter = document.getElementById("searchResultCount");

    // Clear Search Result Counter
    resultCounter.style.display = "none";

    // Clear All Search Filters
    document.getElementById("searchRollNo").value = "";
    document.getElementById("searchCourse").value = "";
    document.getElementById("percentageCondition").value = "";
    document.getElementById("searchPercentage").value = "";

    // Reset Sorting
    document.getElementById("sortStudents").value = "";

    // Load All Students
    await loadStudents();

    // Smooth Scroll to Student Table
    document.querySelector(".table-scroll").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    showMessage(
        "Success!",
        "All Student Records Displayed Successfully!",
        "success"
    );
}



let coursePieChart = null;

// Center Text Plugin for Pie Chart

const centerTextPlugin = {

    id: "centerText",

    afterDraw(chart) {

        const { ctx, chartArea } = chart;

        if (!chartArea) return;

        const centerX =
            (chartArea.left + chartArea.right) / 2;

        const centerY =
            (chartArea.top + chartArea.bottom) / 2;

        const totalStudents =
            chart.data.datasets[0].data.reduce(
                (sum, count) => sum + count, 0
            );

        ctx.save();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // Total Students Number
        ctx.font = "bold 28px Arial";
        ctx.fillStyle = "#1e3a8a";

        ctx.fillText(
            totalStudents,
            centerX,
            centerY - 10
        );

        // Label
        ctx.font = "13px Arial";
        ctx.fillStyle = "#64748b";

        ctx.fillText(
            "Total Students",
            centerX,
            centerY + 18
        );

        ctx.restore();

    }

};

// Register Plugin OUTSIDE the Plugin
Chart.register(centerTextPlugin);
// Course-wise Percentage Pie Chart
function updateCoursePieChart(students) {

    const courseCounts = {};

    // Count Students Course-wise
    students.forEach(student => {

        const courseName = student.course.trim();

        courseCounts[courseName] =
            (courseCounts[courseName] || 0) + 1;

    });

    // Prepare Chart Data
    const courseNames = Object.keys(courseCounts);

    const studentCounts = Object.values(courseCounts);

    const totalStudents = students.length;

    // Calculate Course-wise Percentage
    const percentages = studentCounts.map(count =>
        totalStudents > 0
            ? ((count / totalStudents) * 100).toFixed(2)
            : 0
    );

    // Get Chart Canvas
    const ctx = document.getElementById("coursePieChart");

    if (!ctx) {
        console.error("Pie Chart Canvas not found!");
        return;
    }

    // Destroy Previous Chart
    if (coursePieChart) {
        coursePieChart.destroy();
    }

    // Create New Pie Chart
    coursePieChart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: courseNames,

            datasets: [{

                label: "Course-wise Students",

                data: studentCounts,

               backgroundColor: [
                    "#0052CC",
                    "#008F39",
                    "#FF6B00",
                    "#7209B7",
                    "#D00000",
                    "#0077B6",
                    "#C00070",
                    "#B8860B"
                ],

                borderColor: "#ffffff",

                borderWidth: 3

            }]

        },

        options: {

            // Smooth Chart Animation

            animation: {

                animateRotate: true,

                animateScale: true,

                duration: 1200,

                easing: "easeOutQuart"

            },

            // Hover Effect

            hover: {

                mode: "nearest",

                intersect: true,

                animationDuration: 400

            },

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

              legend: {

    position: "bottom",

    align: "center",

    labels: {

        padding: 20,

        usePointStyle: true,

        pointStyle: "circle",

        boxWidth: 10,

        boxHeight: 10,

        color: "#334155",

        font: {
            size: 13,
            family: "Arial",
            weight: "bold"
        },

        generateLabels: function(chart) {

            const data =
                chart.data.datasets[0].data;

            return chart.data.labels.map((label, index) => ({

                text: label + " - " + data[index] + " Students",

                fillStyle: chart.data.datasets[0].backgroundColor[index],

                strokeStyle: "#ffffff",

                lineWidth: 2,

                hidden: false,

                index: index,

                pointStyle: "circle"

            }));

        }

    }

},



                tooltip: {

                    callbacks: {

                        label: function(context) {

                            const index = context.dataIndex;

                            return context.label + ": " +
                                studentCounts[index] + " Students (" +
                                percentages[index] + "%)";

                        }

                    }

                }

            }

        }

    });

}



let courseBarChart = null;

    // Bar Chart Data Labels Plugin

    const barDataLabelsPlugin = {

    id: "barDataLabels",

    afterDatasetsDraw(chart) {
        // Apply Plugin Only to Bar Chart
    if (chart.canvas.id !== "courseBarChart") return;

        const { ctx } = chart;

        chart.data.datasets.forEach((dataset, datasetIndex) => {

            const meta = chart.getDatasetMeta(datasetIndex);

            meta.data.forEach((bar, index) => {

                const value = dataset.data[index];

                ctx.save();

                ctx.fillStyle = "#1e293b";
                ctx.font = "bold 13px Arial";
                ctx.textAlign = "left";
                ctx.textBaseline = "middle";

                ctx.fillText(
                    value + " Students",
                    bar.x + 10,
                    bar.y
                );

                ctx.restore();

            });

        });

    }

};

// Register Bar Data Labels Plugin
Chart.register(barDataLabelsPlugin);
// Course-wise Bar Chart
function updateCourseBarChart(students) {

    const courseCounts = {};

    // Count Students Course-wise
    students.forEach(student => {

        const courseName = student.course.trim();

        courseCounts[courseName] =
            (courseCounts[courseName] || 0) + 1;

    });

    // Prepare Chart Data
    const courseNames = Object.keys(courseCounts);

    const studentCounts = Object.values(courseCounts);

    // Get Bar Chart Canvas
    const ctx = document.getElementById("courseBarChart");

    if (!ctx) {
        console.error("Bar Chart Canvas not found!");
        return;
    }

    // Destroy Previous Chart
    if (courseBarChart) {
        courseBarChart.destroy();
    }

    // Create Bar Chart
    courseBarChart = new Chart(ctx, {

        type: "bar",

        indexAxis: "y",
        data: {

            labels: courseNames,

            datasets: [{

                label: "Total Students",

                data: studentCounts,

               backgroundColor: [
    ["#0052CC", "#00C6FF"],
    ["#008F39", "#39E75F"],
    ["#FF6B00", "#FFD000"],
    ["#7209B7", "#D500F9"],
    ["#D00000", "#FF5252"],
    ["#0077B6", "#00E5FF"],
    ["#C00070", "#FF69B4"],
    ["#B8860B", "#FFD700"]
].map(colors => {
    const gradient = ctx.getContext("2d")
        .createLinearGradient(0, 0, 400, 0);

    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[1]);

    return gradient;
}),

                borderRadius: 10,

                borderSkipped: false,

                barThickness: 45

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            animation: {
                duration: 1200,
                easing: "easeOutQuart"
            },

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.raw + " Students";
                        }
                    }
                }

            },

          scales: {

    x: {

        beginAtZero: true,

        grid: {
            color: "rgba(148, 163, 184, 0.15)",
            drawBorder: false
        },

        ticks: {
            precision: 0,
            color: "#475569",
            font: {
                size: 12,
                weight: "bold"
            }
        }

    },

    y: {

        grid: {
            display: false,
            drawBorder: false
        },

        ticks: {
            color: "#334155",
            font: {
                size: 12, 
                weight: "bold"
            }
        }

    }

}

        }

    });

}


// Load records when page opens
loadStudents(); 

       // showMessage("Success!", "Professional Popup Working Successfully!", "success");

