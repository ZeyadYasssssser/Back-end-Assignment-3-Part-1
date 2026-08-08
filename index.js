// Part1: Node Internals (3 Grades):

/*

1. Whatis the Node.js Event Loop? 
- The event loop is the heart of Node.js. It enables non-blocking I/O by processing callbacks and managing the execution of asynchronous operations

2. What is Libuv and What Role Does It Play in Node.js? 
- Libuv is a C library that provides the event loop and handles asynchronous I/O operations like file system access, DNS lookups, and networking , It manages the Event Loop and provides a Thread Pool for certain operations, allowing Node.js to handle multiple tasks efficiently without blocking the main thread

3. How Does Node.js Handle Asynchronous Operations Under the Hood?
- Node.js handles asynchronous operations by delegating them to the operating system or to libuv's Thread Pool when necessary. When the operation finishes, its callback is made ready, and the Event Loop eventually executes it when the Call Stack is available 

4. Whatis the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
- call stack  : is where JavaScript functions are executed
- event queue : holds callbacks that are ready to be executed
- event looop : continuously checks the Call Stack and moves ready callbacks for execution when the Call Stack is available

5. Whatis the Node.js Thread Pool and How to Set the Thread Pool Size?
- s a group of threads provided by libuv to handle certain expensive asynchronous operations, such as file system, DNS, crypto, and zlib operations. Its default size is 4 threads, and it can be configured using the (uv threadpool size)environment variable

6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?
- Blocking code stops the execution of the main thread until the operation finishes. Non-blocking code starts an asynchronous operation and allows Node.js to continue executing other code while waiting for the operation to complete

*/
