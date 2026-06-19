// // const express = require("express");
// // console.log("MY NEW CODE IS RUNNING");
// // const app = express();
// // const users = [];
// // app.use(express.json());

// // // app.get("/", (req, res) => {
// // //   res.send("Hello from Giya's first backend!");
// // // });

// // // app.listen(3000, () => {
// // //   console.log("Server running on port 3000");
// // // });

// // app.get("/users", (req, res) => {
// //   res.json(users);
// // });
// // app.get("/users/:id", (req, res) => {
// //   const id = parseInt(req.params.id);

// //   const user = users.find((u) => u.id === id);

// //   res.json(user);
// // });
// // // app.get("/users", (req, res) => {
// // //   res.json([
// // //     {
// // //       id: 1,
// // //       name: "Giya",
// // //       role: "Flutter Developer"
// // //     }
// // //   ]);
// // // });
// // // app.post("/users", (req, res) => {
// // //   console.log(req.body);

// // //   res.send("Received");
// // // });


// // // app.post("/users", (req, res) => {
// // //   users.push(req.body);

// // //   res.json({
// // //      test: "GIYA_BACKEND_V2",
// // //     message: "User added successfully",
// // //     users: users
// // //   });
// // // });

// // /// WITH INDEX

// // // app.post("/users", (req, res) => {
// // //   const newUser = {
// // //     id: users.length + 1,
// // //     name: req.body.name,
// // //     role: req.body.role,
// // //   };

// // //   users.push(newUser);

// // //   res.json({
// // //     message: "User added successfully",
// // //     user: newUser,
// // //   });
// // // });

// // app.post("/users", (req, res) => {
// //   const { name, role } = req.body;

// //   if (!name || !role) {
// //     return res.status(400).json({
// //       message: "Name and role are required",
// //     });
// //   }

// //   const newUser = {
// //     id: users.length + 1,
// //     name,
// //     role,
// //   };

// //   users.push(newUser);

// //   res.json(newUser);
// // });
// // app.delete("/users/:id", (req, res) => {
// //   const id = parseInt(req.params.id);

// //   const index = users.findIndex((u) => u.id === id);

// //   users.splice(index, 1);

// //   res.json({
// //     message: "User deleted successfully",
// //   });
// // });

// // app.put("/users/:id", (req, res) => {
// //   const id = parseInt(req.params.id);

// //   const user = users.find((u) => u.id === id);

// //   if (!user) {
// //     return res.status(404).json({
// //       message: "User not found",
// //     });
// //   }

// //   user.name = req.body.name;
// //   user.role = req.body.role;

// //   res.json(user);
// // });
// // app.listen(5000, () => {
// //   console.log("Server running on port 5000");
// // });




// /// student management app 


// const express = require("express");

// const app = express();

// app.use(express.json());

// const students = [];
// app.post("/students", (req, res) => {
//   const { name, course } = req.body;

//   if (!name || !course) {
//     return res.status(400).json({
//       message: "Name and course are required",
//     });
//   }

//   const newStudent = {
//     id: students.length + 1,
//     name,
//     course,
//   };

//   students.push(newStudent);

//   res.json(newStudent);
// });
// app.get("/students", (req, res) => {
//   res.json(students);
// });
// app.get("/students/:id", (req, res) => {
//   const id = parseInt(req.params.id);

//   const student = students.find((s) => s.id === id);

//   if (!student) {
//     return res.status(404).json({
//       message: "Student not found",
//     });
//   }

//   res.json(student);
// });

// app.put("/students/:id", (req, res) => {
//   const id = parseInt(req.params.id);

//   const student = students.find((s) => s.id === id);

//   if (!student) {
//     return res.status(404).json({
//       message: "Student not found",
//     });
//   }

//   student.name = req.body.name;
//   student.course = req.body.course;

//   res.json(student);
// });



//  app.delete("/students/:id", (req, res) => {
//   const id = parseInt(req.params.id);

//   const index = students.findIndex((u) => u.id === id);

//   students.splice(index, 1);

//   res.json({
//     message: "User deleted successfully",
//   });
// });

// app.listen(5000, () => {
//   console.log("Student API running on port 5000");
// });







const express = require("express");
const bcrypt = require("bcryptjs");

const app = express();

app.use(express.json());

const users = [];

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Name, email and password are required",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password: hashedPassword,
  };

  users.push(newUser);

  res.json({
    message: "User registered successfully",
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    },
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});