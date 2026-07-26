# 🎓 Government School Attendance & Dropout Early Warning System

## 📌 Project Description

The Government School Attendance & Dropout Early Warning System is a full-stack web application developed to help schools manage student attendance digitally. The system records daily attendance, calculates attendance percentage, and identifies students who are at risk of dropping out using an early warning mechanism.

---

## 🚀 Features

- Add New Student
- Record Daily Attendance
- Search Student Records
- Attendance Dashboard
- Attendance Percentage Calculation
- Early Warning System
- Edit Attendance
- Delete Attendance
- Responsive User Interface
- MongoDB Database Integration

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

---

## 📂 Project Structure

```
Attendance-EarlyWarning-System
│
├── backend
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   └── server.js
│
├── frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/Attendance-EarlyWarning-System.git
```

### Install Dependencies

```bash
npm install
```

### Create .env File

```env
MONGO_URI=mongodb://127.0.0.1:27017/attendanceDB
PORT=5000
```

### Start Backend

```bash
npm run dev
```

---

## 📡 API Endpoints

### Student APIs

- POST `/api/students/add`
- GET `/api/students`
- GET `/api/students/search?name=StudentName`

### Attendance APIs

- POST `/api/attendance/add`
- GET `/api/attendance`
- PUT `/api/attendance/update/:id`
- DELETE `/api/attendance/delete/:id`

---

## 📸 Screenshots

Add your project screenshots inside a folder named **screenshots**.

Example:

- Dashboard
- Add Student
- Add Attendance
- Attendance Records

---

## 🎥 Demo Video

Add your Google Drive or YouTube Demo Video Link here.

https://drive.google.com/file/d/1XqnmJXOx4vIiX17ONw7PzVm4BZe9bUhV/view?usp=drivesdk

---

## 📈 Future Enhancements

- Student Login
- Teacher Login
- Parent Portal
- SMS Alerts
- Email Notifications
- Monthly Attendance Reports

---

## 👩‍💻 Developer

**Keerthana R**

B.E Computer Science and Engineering

Prince Dr. K. Vasudevan College of Engineering and Technology

---

## 📄 License

This project is developed for academic and educational purposes.
