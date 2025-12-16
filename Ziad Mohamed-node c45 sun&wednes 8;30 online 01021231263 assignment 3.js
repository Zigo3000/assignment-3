/*
const fs = require("fs");


const readStream = fs.createReadStream("./big.txt");


readStream.on("data", (chunk) => {
  console.log("New chunk received:");
  console.log(chunk.toString());
});


readStream.on("end", () => {
  console.log("Finished reading file");
});


readStream.on("error", (err) => {
  console.log("Error:", err);
});

//2

const fs = require("fs");


const readStream = fs.createReadStream("./source.txt");


const writeStream = fs.createWriteStream("./dest.txt");


readStream.pipe(writeStream);


writeStream.on("finish", () => {
  console.log("File copied using streams");
});


readStream.on("error", (err) => {
  console.log("Read error:", err);
});

writeStream.on("error", (err) => {
  console.log("Write error:", err);
});

//3
const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");


const readStream = fs.createReadStream("./data.txt");
const gzip = zlib.createGzip();
const writeStream = fs.createWriteStream("./data.txt.gz");


pipeline(
  readStream,
  gzip,
  writeStream,
  (err) => {
    if (err) {
      console.log("Pipeline failed:", err);
    } else {
      console.log("File compressed successfully using pipeline");
    }
  }
);

//2.1
const http = require("http");
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "users.json");

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/user") {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const newUser = JSON.parse(body);

      
      const fileData = fs.readFileSync(filePath, "utf-8");
      const data = JSON.parse(fileData);

    
      const emailExists = data.users.find(
        user => user.email === newUser.email
      );

      res.setHeader("Content-Type", "application/json");

      if (emailExists) {
        res.writeHead(400);
        res.end(JSON.stringify({ message: "Email already exists." }));
      } else {
        data.users.push(newUser);


        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

        res.writeHead(201);
        res.end(JSON.stringify({ message: "User added successfully." }));
      }
    });
  } else {
    res.writeHead(404);
    res.end("Route not found");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});

//2.2

const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const USERS_FILE = "./users.json";


app.patch("/user/:id", (req, res) => {
  const userId = Number(req.params.id);
  const { name, age, email } = req.body;

  
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));

  
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.json({ message: "User ID not found." });
  }

 
  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;
  if (email !== undefined) user.email = email;

  
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

  res.json({ message: "User updated successfully." });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});


//2.3
const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.delete("/user/:id", (req, res) => {
  const userId = parseInt(req.params.id);

  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file" });
    }

    let users = JSON.parse(data);

    const userIndex = users.findIndex((user) => user.id === userId);

    if (userIndex === -1) {
      return res.json({ message: "User ID not found." });
    }

    users.splice(userIndex, 1);

    fs.writeFile(
      "users.json",
      JSON.stringify(users, null, 2),
      (err) => {
        if (err) {
          return res.status(500).json({ message: "Error saving file" });
        }

        res.json({ message: "User deleted successfully." });
      }
    );
  });
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

//2.4
const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;


app.get("/users", (req, res) => {
  fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading file" });
    }

    const users = JSON.parse(data);
    res.json(users);
  });
});


app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

//2.5
const express = require("express");
const app = express();

app.use(express.json());


const users = [
  { id: 1, name: "User 1", age: 27, email: "user@email.com" },
  { id: 2, name: "User 2", age: 30, email: "user2@email.com" }
];


app.get("/user/:id", (req, res) => {
  const userId = parseInt(req.params.id);

  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({
      message: "User not found."
    });
  }

  res.json(user);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

essay questions:
Got you 👍
Here’s a clear, exam-friendly explanation for each question. Simple words, straight to the point.


---

1. What is the Node.js Event Loop? (0.5 Grade)

The Event Loop is the system that allows Node.js to handle many tasks at the same time without blocking the program.

 It keeps checking:

Is there finished async work?

If yes → execute its callback


In short:
The Event Loop makes Node.js non-blocking and asynchronous.


---

2. What is Libuv and What Role Does It Play in Node.js? (0.5 Grade)

Libuv is a C library used by Node.js.

Its role:

Handles asynchronous operations

Manages the event loop

Provides the thread pool

Works with the OS (file system, timers, networking)


In short:
Libuv is the engine that does the heavy async work behind the scenes.


---

3. How Does Node.js Handle Asynchronous Operations Under the Hood? (0.5 Grade)

Here’s what happens step by step:

1. Node.js sends async tasks (like file read, timers) to Libuv


2. Libuv handles them using:

OS async features

Or the thread pool



3. When finished, the callback is put in the event queue


4. The event loop pushes it to the call stack to execute



 Result: Node.js stays fast and never waits.


---

4. Difference Between Call Stack, Event Queue, and Event Loop? (0.5 Grade)

 Call Stack

Executes synchronous code

One thing at a time

Last in, first out (LIFO)


 Event Queue

Holds callbacks of finished async tasks

Waiting to be executed


 Event Loop

Watches the call stack

If empty → moves tasks from event queue to call stack


In short:
Call Stack = execute
Event Queue = wait
Event Loop = manager


---

5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade)

The thread pool is a group of background threads used for:

File system operations

Crypto

DNS

Compression


🔹 Default size: 4 threads

Change thread pool size:

UV_THREADPOOL_SIZE=8 node app.js

Or inside code (before async work):

process.env.UV_THREADPOOL_SIZE = 8;


---

6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? (0.5 Grade)

Blocking Code

Stops the program

Example: fs.readFileSync()

Call stack waits 


Non-Blocking Code

Runs in background

Example: fs.readFile()

Program continues 


Node.js prefers non-blocking code, so it can handle thousands of users efficiently.


---

🔥 One-line summary for exams:

> Node.js uses the event loop, Libuv, and non-blocking async operations to handle multiple tasks efficiently using a single thread.



If you want, I can shorten this to pure exam answers or add diagrams explanation 