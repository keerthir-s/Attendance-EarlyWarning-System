// ==========================================
// Government School Attendance System
// Premium JavaScript
// Part 1
// ==========================================

const BASE_URL = "http://localhost:5000/api";
let editAttendanceId = null;
// ==========================================
// Current Date & Time
// ==========================================

function updateDateTime() {

    const now = new Date();

    const dateOptions = {

        day: "numeric",
        month: "long",
        year: "numeric"

    };

    const currentDate = document.getElementById("currentDate");

    const currentTime = document.getElementById("currentTime");

    if (currentDate) {

        currentDate.innerHTML =
            now.toLocaleDateString("en-GB", dateOptions);

    }

    if (currentTime) {

        currentTime.innerHTML =
            now.toLocaleTimeString();

    }

}

setInterval(updateDateTime, 1000);

// ==========================================
// Show Message
// ==========================================

function showMessage(message, color) {

    const msg = document.getElementById("message");

    if (!msg) return;

    msg.innerHTML = message;

    msg.style.color = color;

    msg.style.fontWeight = "bold";

    setTimeout(() => {

        msg.innerHTML = "";

    }, 3000);

}

// ==========================================
// Show Student Message
// ==========================================

function showStudentMessage(message, color) {

    const msg = document.getElementById("studentMessage");

    if (!msg) return;

    msg.innerHTML = message;

    msg.style.color = color;

    msg.style.fontWeight = "bold";

    setTimeout(() => {

        msg.innerHTML = "";

    }, 3000);

}

// ==========================================
// Add Student
// ==========================================

async function addStudent() {

    const studentId =
        document.getElementById("studentIdAdd").value.trim();

    const studentName =
        document.getElementById("studentName").value.trim();

    const classSection =
        document.getElementById("classSection").value.trim();

    const loading =
        document.getElementById("studentLoading");

    const button =
        document.getElementById("studentBtn");

    if (
        studentId === "" ||
        studentName === "" ||
        classSection === ""
    ) {

        showStudentMessage(
            "⚠ Please fill all fields",
            "red"
        );

        return;

    }

    loading.style.display = "block";

    button.disabled = true;

    button.innerHTML =
        `<i class="fa-solid fa-spinner fa-spin"></i>
         Adding...`;

    try {

        const response = await fetch(

            BASE_URL + "/students/add",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    studentId,
                    studentName,
                    classSection

                })

            }

        );

        const data = await response.json();

        if (response.ok) {

            showStudentMessage(
                "✅ Student Added Successfully",
                "green"
            );

            document.getElementById("studentIdAdd").value = "";

            document.getElementById("studentName").value = "";

            document.getElementById("classSection").value = "";

            refreshDashboard();

        }

        else {

            showStudentMessage(
                data.message,
                "red"
            );

        }

    }

    catch (error) {

        console.log(error);

        showStudentMessage(
            "❌ Server Connection Failed",
            "red"
        );

    }

    finally {

        loading.style.display = "none";

        button.disabled = false;

        button.innerHTML =
            `<i class="fa-solid fa-user-plus"></i>
             Add Student`;

    }

}
// ==========================================
// Add Attendance
// ==========================================

async function addAttendance() {

    const studentId =
        document.getElementById("studentId").value.trim();

    const date =
        document.getElementById("date").value;

    const status =
        document.getElementById("status").value;

    const loading =
        document.getElementById("loading");

    const button =
        document.getElementById("addBtn");

    if (
        studentId === "" ||
        date === "" ||
        status === ""
    ) {

        showMessage(
            "⚠ Please fill all fields",
            "red"
        );

        return;

    }

    loading.style.display = "block";

    button.disabled = true;

    button.innerHTML =
        `<i class="fa-solid fa-spinner fa-spin"></i>
        Saving...`;

    try {

       let response;

if (editAttendanceId) {

    response = await fetch(

        BASE_URL + "/attendance/update/" + editAttendanceId,

        {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                studentId,
                date,
                status

            })

        }

    );

}

else {

    response = await fetch(

        BASE_URL + "/attendance/add",

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                studentId,
                date,
                status

            })

        }

    );

}

        const data = await response.json();

      if (response.ok) {

    showMessage(

        editAttendanceId
        ? "✅ Attendance Updated Successfully"
        : "✅ Attendance Added Successfully",

        "green"

    );

    document.getElementById("studentId").value = "";

    document.getElementById("date").value = "";

    document.getElementById("status").value = "";

    editAttendanceId = null;

    document.getElementById("addBtn").innerHTML =
    `<i class="fa-solid fa-calendar-check"></i> Save Attendance`;

    setTodayDate();

    refreshDashboard();

}

        else {

            showMessage(
                data.message,
                "red"
            );

        }

    }

    catch (error) {

        console.log(error);

        showMessage(
            "❌ Server Connection Failed",
            "red"
        );

    }

    finally {

        loading.style.display = "none";

        button.disabled = false;

        button.innerHTML =
            `<i class="fa-solid fa-calendar-check"></i>
            Save Attendance`;

    }

}

// ==========================================
// Dashboard
// ==========================================

async function loadDashboard() {

    try {

        const studentResponse =
            await fetch(BASE_URL + "/students");

        const students =
            await studentResponse.json();

        const attendanceResponse =
            await fetch(BASE_URL + "/attendance");

        const attendance =
            await attendanceResponse.json();

        document.getElementById("totalStudents").innerHTML =
            students.length;

        let present = 0;
        let absent = 0;
        let highRisk = 0;

        attendance.forEach(record => {

            if (record.status === "Present") {

                present++;

            } else {

                absent++;

            }

            if (record.warningStatus === "High Risk") {

                highRisk++;

            }

        });

        document.getElementById("presentCount").innerHTML = present;
        document.getElementById("absentCount").innerHTML = absent;
        document.getElementById("highRiskCount").innerHTML = highRisk;

    }

    catch (error) {

        console.log(error);

    }

}

// ==========================================
// Refresh Dashboard
// ==========================================

function refreshDashboard() {

    loadDashboard();

    loadAttendance();

}
// ==========================================
// Load Attendance Table
// ==========================================

async function loadAttendance() {

    try {

        const response =
            await fetch(BASE_URL + "/attendance");

        const data =
            await response.json();

        const tbody =
            document.getElementById("attendanceBody");

        tbody.innerHTML = "";

        data.forEach(record => {

            let statusBadge = "";

            if (record.status === "Present") {

                statusBadge = `
                    <span class="status present">
                        ✅ Present
                    </span>
                `;

            }

            else {

                statusBadge = `
                    <span class="status absent">
                        ❌ Absent
                    </span>
                `;

            }

            let warningBadge = "";

            if (record.warningStatus === "Safe") {

                warningBadge = `
                    <span class="safe">
                        🟢 Safe
                    </span>
                `;

            }

            else if (record.warningStatus === "Warning") {

                warningBadge = `
                    <span class="warning">
                        🟡 Warning
                    </span>
                `;

            }

            else {

                warningBadge = `
                    <span class="danger">
                        🔴 High Risk
                    </span>
                `;

            }

            tbody.innerHTML += `

                <tr>

                    <td>${record.studentId}</td>

                    <td>${record.studentName}</td>

                    <td>${record.classSection}</td>

                    <td>${new Date(record.date).toLocaleDateString()}</td>

                    <td>${statusBadge}</td>

                    <td>${record.attendancePercentage}</td>

<td>${warningBadge}</td>

<td>

    <button
        class="edit-btn"
        onclick="editAttendance('${record._id}')">

        Edit

    </button>

    <button
        class="delete-btn"
        onclick="deleteAttendance('${record._id}')">

        Delete

    </button>

</td>

</tr>

            `;

        });

    }

    catch (error) {

        console.log(error);

    }

}

// ==========================================
// Search Student
// ==========================================

async function searchStudent() {

    const keyword =
        document.getElementById("searchInput").value.trim();

    if (keyword === "") {

        loadAttendance();

        return;

    }

    try {

        const studentResponse = await fetch(

            BASE_URL +
            "/students/search?name=" +
            keyword

        );

        const students =
            await studentResponse.json();

        const attendanceResponse =
            await fetch(BASE_URL + "/attendance");

        const attendance =
            await attendanceResponse.json();

        const tbody =
            document.getElementById("attendanceBody");

        tbody.innerHTML = "";

        students.forEach(student => {

            const records = attendance.filter(record =>

                record.studentId === student.studentId

            );

            records.forEach(record => {

                let statusBadge =
                    record.status === "Present"

                        ? `<span class="status present">✅ Present</span>`

                        : `<span class="status absent">❌ Absent</span>`;

                let warningBadge = "";

                if (record.warningStatus === "Safe") {

                    warningBadge =
                        `<span class="safe">🟢 Safe</span>`;

                }

                else if (record.warningStatus === "Warning") {

                    warningBadge =
                        `<span class="warning">🟡 Warning</span>`;

                }

                else {

                    warningBadge =
                        `<span class="danger">🔴 High Risk</span>`;

                }

                tbody.innerHTML += `

                    <tr>

                        <td>${record.studentId}</td>

                        <td>${record.studentName}</td>

                        <td>${record.classSection}</td>

                        <td>${new Date(record.date).toLocaleDateString()}</td>

                        <td>${statusBadge}</td>

                        <td>${record.attendancePercentage}</td>

                        <td>${warningBadge}</td>

                    </tr>

                `;

            });

        });

        if (tbody.innerHTML === "") {

            tbody.innerHTML = `

                <tr>

                    <td colspan="7"
                        style="text-align:center;
                               color:red;
                               font-weight:bold;">

                        ❌ No Student Found

                    </td>

                </tr>

            `;

        }

    }

    catch (error) {

        console.log(error);

    }

}
// ==========================================
// Set Today's Date Automatically
// ==========================================

function setTodayDate() {

    const dateInput = document.getElementById("date");

    if (!dateInput) return;

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    dateInput.value = `${year}-${month}-${day}`;

}

// ==========================================
// Page Load
// ==========================================

window.onload = function () {

    updateDateTime();

    setTodayDate();

    refreshDashboard();

};

// ==========================================
// Auto Refresh Dashboard
// ==========================================

setInterval(() => {

    refreshDashboard();

}, 10000);

// ==========================================
// Live Clock
// ==========================================

setInterval(() => {

    updateDateTime();

}, 1000);

// ==========================================
// Search on Enter Key
// ==========================================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keypress", function (event) {

        if (event.key === "Enter") {

            searchStudent();

        }

    });

}

// ==========================================
// Button Hover Effect
// ==========================================

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.02)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});

console.log("✅ Government School Attendance System Loaded Successfully");
// ==========================================
// Edit Attendance
// ==========================================

// ==========================================
// Edit Attendance
// ==========================================

async function editAttendance(id) {

    try {

        const response = await fetch(BASE_URL + "/attendance");

        const attendance = await response.json();

        const record = attendance.find(item => item._id === id);

        if (!record) {

            alert("Attendance Record Not Found");

            return;

        }

        editAttendanceId = id;

        document.getElementById("studentId").value = record.studentId;

        document.getElementById("date").value =
            record.date.split("T")[0];

        document.getElementById("status").value =
            record.status;

        document.getElementById("addBtn").innerHTML =
            `<i class="fa-solid fa-pen"></i> Update Attendance`;

    }

    catch (error) {

        console.log(error);

    }

}

// ==========================================
// Delete Attendance
// ==========================================

async function deleteAttendance(id) {

    const confirmDelete = confirm("Are you sure you want to delete this attendance record?");

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            BASE_URL + "/attendance/delete/" + id,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        alert(data.message);

        refreshDashboard();

    }

    catch (error) {

        console.log(error);

    }

}