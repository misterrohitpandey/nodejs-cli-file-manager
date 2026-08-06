import * as fs from "node:fs/promises";

export async function createFile(filePath, content = "") {
  try {
    await fs.writeFile(filePath, content);
  } catch (err) {
    console.log("Error: ", err);
  }
}

export async function createFolder(folderName) {
  try {
    await fs.mkdir(folderName, { recursive: true });
  } catch (err) {
    console.log("Error: ", err);
  }
}

export async function writeToFile(filePath, content = "") {
  try {
    await fs.appendFile(filePath, content);
  } catch (err) {
    console.log("Error: ", err);
  }
}

async function readFile(filePath) {
  try {
    const data = await fs.readFile(filePath, { encoding: "utf-8" });
    console.log(data);
  } catch (err) {
    console.log("Error: ", err);
  }
}

export async function deleteFile(filePath) {
  try {
    await fs.unlink(filePath, { recursive: true });
  } catch (err) {
    console.log("Error: ", err);
  }
}

export async function deleteFolder(folderName) {
  try {
    await fs.rm(folderName, { recursive: true });
  } catch (err) {
    console.log("Error: ", err);
  }
}

async function getFileStats(filePath) {
  try {
    const stats = await fs.stat(filePath);

    return {
      FileSize: (stats.size / 1024).toFixed(2) + " KB",
      FileCreated: stats.birthtime.toLocaleString(),
      FileModified: stats.mtime.toLocaleString(),
    };
  } catch (err) {
    console.log("Error: ", err);
  }
}

export async function listFolderItems(folderPath = "./") {
  try {
    const items = await fs.readdir(folderPath, { withFileTypes: true });
    return items;
  } catch (err) {
    console.log("Error: ", err);
  }
}

// createFile("./hey.txt", "Hello World!");
// createFolder("./myFolder/image/logos");
// writeToFile("hey.txt", "Hello Nodejs!\n");
// readFile("hey.txt");
// deleteFile("hey.txt");
// deleteFolder("./myFolder");
/* getFileStats("./test.txt").then((data) => {
    console.log(data);
}); */
