# Mongosh part (Assignment)

Use these commands in `mongosh`:

```javascript
use nti_courses

db.courses.insertMany([
  { title: "HTML Basics", hours: 10, level: "Beginner" },
  { title: "CSS Fundamentals", hours: 12, level: "Beginner" },
  { title: "JavaScript Essentials", hours: 25, level: "Intermediate" },
  { title: "Node.js API Development", hours: 30, level: "Advanced" },
  { title: "MongoDB for Developers", hours: 20, level: "Beginner" }
])

// Courses with level "Beginner"
db.courses.find({ level: "Beginner" })

// Top 3 courses by hours
db.courses.find().sort({ hours: -1 }).limit(3)

// Count all courses
db.courses.countDocuments()
```
