# Node.js CLI File Manager

A simple Node.js command-line file manager with an interactive menu for creating, writing, listing, and deleting files and folders.

## Screenshots

![File Manager menu](./assets/Demo-Screenshot.png)

## Features

- Create folders
- Create files
- Write content to files
- Delete files
- Delete folders
- List directory contents
- Colorful terminal UI using `chalk`

## Built with

- Node.js
- `readline/promises`
- `fs/promises`
- `chalk`

## Usage

1. Open the project folder in your terminal.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the application:
   ```bash
   node fileManager.js
   ```
4. Follow the menu prompts:
   - Choose a number from the menu.
   - Enter a file or folder path when requested.
   - Press `Enter` to return to the menu after each action.

## Project structure

- `fileManager.js` — CLI interface and menu handling
- `fileManagerHelper.js` — filesystem operations

## Notes

- The app uses the current directory when the list command is run without a path.
- The program will continue showing the menu until you select `Exit`.

## Optional improvements

- Add file read/display support
- Add rename and copy operations
- Improve input validation and error messages
- Add example screenshots or GIFs
