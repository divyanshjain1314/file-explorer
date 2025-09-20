File Explorer

A simple and intuitive file explorer application built with React, leveraging Tailwind CSS for a clean and modern UI, and SweetAlert2 for user-friendly alerts.

Features

    Directory Tree View: A collapsible sidebar showing the file system hierarchy.

    Dynamic Content Display: View files and folders of the currently selected directory.

    Create Items: Easily create new files and folders.

    Rename & Delete: Edit and remove files or folders with confirmation alerts.

    Search: Filter items in the current directory using a search bar.

    Navigation: Navigate between parent directories with a dedicated "Up" button.

    Responsive UI: The layout adjusts for different screen sizes.

Installation

Prerequisites

    Node.js (LTS version recommended)

    npm or yarn

Steps

    Clone the repository:
    Bash

git clone <your-repository-url>
cd <your-repository-name>

Install dependencies:
This project uses react-icons, and sweetalert2. Install them along with other project dependencies.
Bash

    npm install
    # or
    yarn install

Running the Application

After installing the dependencies, you can start the development server.
Bash

npm run dev
# or
yarn run dev

The application will be available at http://localhost:5173 in your web browser. The app features hot reloading, so any changes you make to the code will be automatically reflected.

Testing

While this project does not include a dedicated test suite, you can manually test the application's core functionalities by interacting with the UI.

How to test:

    Navigation: Click on folders in the directory tree or in the main content area to navigate.

    Creating Items: Click the ellipsis (...) menu, select "New Folder" or "New File", and enter a name.

    Renaming Items: Double-click on a file or folder name, or click the edit icon, to enter rename mode.

    Deleting Items: Click the trash can icon next to a file or folder. A SweetAlert confirmation will appear.

    Search: Type a name into the search bar to filter the displayed items.

    Responsive Design: Resize your browser window to see how the layout adapts for different screen sizes.

    Draggable Items: Making file and folder icons and names draggable. This will be handled by the draggable HTML attribute and the onDragStart event handler.
