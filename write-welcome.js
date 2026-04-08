const fs = require("fs");

fs.writeFile("welcome.txt", "Hello Node\n", (err) => {
  if (err) {
    console.error("Error creating welcome.txt:", err);
    return;
  }
  console.log("welcome.txt has been created with content: Hello Node");
});
