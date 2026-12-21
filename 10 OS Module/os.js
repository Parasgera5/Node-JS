const os = require("os");

// Get the os platform & user info
console.log("Platofrm: ", os.platform());
console.log("User Info: ", os.userInfo());

console.log("User Info: ", os.arch());

console.log("Free Memory: ", os.freemem()); // to get the free memory in bytes
console.log("Total Memory: ", os.totalmem()); // to get the total memory in bytes

console.log("System Uptime: ", os.uptime()); // to get the uptime of the system in seconds

console.log("Home Directory: ", os.homedir()); // to get the home directory of the user

console.log("Host Name: ", os.hostname()); // to get the host name of the system

console.log("CPU Info: ", os.cpus()); // to get the cpu info of the system

console.log("Network Interfaces: ", os.networkInterfaces()); // to get the network interfaces of the system

console.log("Temporary Directory: ", os.tmpdir()); // to get the temporary directory of the system

console.log("Endianness: ", os.endianness()); // to get the endianness of the system

console.log("Release: ", os.release()); // to get the release of the system

console.log("Operating System: ", os.type()); // to get the operating system of the system