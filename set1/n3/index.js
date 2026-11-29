const fs = require("fs");
const path = require("path");

// Create files directory if it doesn't exist
const filesDir = path.join(__dirname, "files");

if (!fs.existsSync(filesDir)) {
  fs.mkdirSync(filesDir);
}

const command = process.argv[2];
const fileName = process.argv[3];
const content = process.argv[4];

if (fileName) {
  var filePath = path.join(filesDir, fileName);
}

switch (command) {
  case "create":
    fs.writeFile(filePath, content || "", (err) => {
      if (err) {
        console.error("Error creating file.");
        return;
      }
      console.log(`File created: ${filePath}`);
    });
    break;

  case "read":
    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        console.log("File does not exist.");
        return;
      }
      console.log(`Contents:\n${data}`);
    });
    break;

  case "update":
    fs.appendFile(filePath, content || "", (err) => {
      if (err) {
        console.log("File does not exist.");
        return;
      }
      console.log(`File updated: ${filePath}`);
    });
    break;

  case "delete":
    fs.unlink(filePath, (err) => {
      if (err) {
        console.log("File does not exist.");
        return;
      }
      console.log(`File deleted: ${filePath}`);
    });
    break;

  case "list":
    fs.readdir(filesDir, (err, files) => {
      if (err) {
        console.log("Cannot read files folder.");
        return;
      }

      files.forEach((file) => {
        const fullPath = path.join(filesDir, file);

        fs.readFile(fullPath, "utf8", (err, data) => {
          if (err) {
            console.log(`Error reading ${file}`);
            return;
          }

          console.log("------------------------");
          console.log("Full Path:", fullPath);
          console.log("File Name:", path.basename(file));
          console.log("Extension:", path.extname(file));
          console.log("Contents:", data);
        });
      });
    });
    break;

  default:
    console.log(`
Available Commands:
node index.js create <filename> "<content>"
node index.js read <filename>
node index.js update <filename> "<content>"
node index.js delete <filename>
node index.js list
`);
}
