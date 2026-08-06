// In-built module imports
import * as rl from "node:readline/promises";
import { stdin, stdout } from "node:process";

// Third party library imports
import chalk from "chalk";

// Importing functions from fileManagerHelper.js
import {
  createFolder,
  createFile,
  writeToFile,
  deleteFile,
  deleteFolder,
  listFolderItems,
} from "./fileManagerHelper.js";

// Create a readline interface for user input
const readlineInterface = rl.createInterface({
  input: stdin,
  output: stdout,
});

// Function to display the menu options
async function menu() {
  // Clear the console before displaying the menu
  console.clear();

  console.log(chalk.bgMagenta("\n====== 📂 File Manager ======\n"));

  const options = [
    "Create Folder",
    "Create File",
    "Write to File",
    "Delete File",
    "Delete Folder",
    "List Items",
    "Exit",
  ];

  // Display the menu options with colored formatting
  options.forEach((option, index) => {
    console.log(chalk.cyan(index + 1) + ". " + chalk.yellow(option));
  });

  // Prompt the user to select an option
  const answer = await readlineInterface.question(
    chalk.red("\nSelect an option (1-7): "),
  );

  switch (answer) {
    case "1":
      // Call the function to create a folder
      const folderPath = await readlineInterface.question(
        chalk.red("Enter the folder path: "),
      );

      await createFolder(folderPath);
      console.log(chalk.green(`Folder created successfully!`));
      break;

    case "2":
      // Call the function to create a file
      const filePath = await readlineInterface.question(
        chalk.red("Enter the file path: "),
      );

      await createFile(filePath);
      console.log(chalk.green(`File created successfully!`));
      break;

    case "3":
      // Call the function to write to a file
      const fileToWritePath = await readlineInterface.question(
        chalk.red("Enter the file path to write to: "),
      );
      const contentToWrite = await readlineInterface.question(
        chalk.red("Enter the content to write: "),
      );

      await writeToFile(fileToWritePath, contentToWrite);
      console.log(chalk.green(`Content written to file successfully!`));
      break;

    case "4":
      // Call the function to delete a file
      const fileToDeletePath = await readlineInterface.question(
        chalk.red("Enter the file path to delete: "),
      );

      await deleteFile(fileToDeletePath);
      console.log(chalk.green(`File deleted successfully!`));
      break;

    case "5":
      // Call the function to delete a folder
      const folderToDeletePath = await readlineInterface.question(
        chalk.red("Enter the folder path to delete: "),
      );

      await deleteFolder(folderToDeletePath);
      console.log(chalk.green(`Folder deleted successfully!`));
      break;

    case "6":
      // Call the function to list items in a folder
      const folderToListPath = await readlineInterface.question(
        chalk.red("Folder path (Press Enter for current directory)): "),
      );
      const items = await listFolderItems(folderToListPath || "./");

      console.log(chalk.bgCyan("\n=== Items in folder: ===\n"));

      items.forEach((item, index) => {
        const icon = item.isDirectory() ? "📂" : "📄";
        console.log(icon + " " + chalk.yellow(item.name));
      });

      break;

    case "7":
      console.log(
        chalk.bgAnsi256(88)("\nExiting the File Manager. Goodbye!\n"),
      );
      readlineInterface.close();
      return;

    default:
      console.log(chalk.bgRed("Invalid option. Please try again."));
      break;
  }

  // Wait for the user to press Enter before returning to the menu
  await readlineInterface.question(chalk.gray("\nPress Enter to continue..."));

  // Call the menu function again (recursively) to display the menu after an action
  menu();
}

menu();
