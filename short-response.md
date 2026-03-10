# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

When a server is listening that means that the server is waiting to receive incoming `HTTP requests` from a specific port. The host is the **network address** of a machine that can have many **ports** for different applications. Local host refers to the programmer's **own computer**.

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

`req` and `res` are the **request object** being sent to the server and the **response object** being sent from the server. `req.method` allows you to see the method of the request. `res.writeHead()` allows the server to write a header in the response.

---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

Routing is how a server knows what to do with a request based on the content of the request. With `node:http`, you check the `req` and `res` objects for a desired input and then you use `if/else()` statements to define **what the server should respond with**. We use return after `res.end()` to make sure that **no other cod**e in the route handlers gets executed after the code that was supposed to run.
