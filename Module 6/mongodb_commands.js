use college
db.students.insertMany([
  { id: 1, name: "Arun", course: "Java" },
  { id: 3, name: "Karthik", course: "Python", skills: ["Python"] }
])
db.students.find()
db.students.updateOne({ id: 3 }, { $set: { course: "Full Stack Java" } })
db.students.updateOne({ id: 3 }, { $set: { skills: ["C", "C++", "SQL", "Python"] } })
db.students.updateMany({ name: "Arun" }, { $set: { course: "Full Stack Java" } })
db.students.updateOne({ id: 3 }, { $push: { skills: "JavaScript" } })
db.students.updateOne({ id: 3 }, { $pull: { skills: "Python" } })
db.students.find()
db.students.updateOne({ id: 3 }, { $unset: { skills: "" } })
db.students.replaceOne({ id: 3 }, { id: 3, name: "Karthik", department: "CSE", college: "PEC" })
db.students.find()
db.students.deleteOne({ id: 3 })
db.students.deleteMany({ course: "Full Stack Java" })
db.students.find()