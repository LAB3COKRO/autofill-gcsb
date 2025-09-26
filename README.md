# Chrome Autofill Extension

This Chrome extension automatically fills out form fields on web pages based on predefined data. It is designed to streamline the process of entering repetitive information, saving users time and effort.

## Features

- Autofills form fields using predefined data.
- Listens for messages from the background script to trigger autofill functionality.
- Easy to install and use.

## Installation

1. Download or clone the repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable "Developer mode" by toggling the switch in the top right corner.
4. Click on "Load unpacked" and select the `src` directory of the project.
5. The extension should now be installed and active.

## Usage

Once the extension is installed, navigate to a web page with form fields. The extension will automatically fill in the fields based on the predefined data when triggered.

## Development

To modify the autofill data or functionality, edit the `src/autofill.js` file. The background script can be found in `src/background.js`, and the content script is located in `src/content.js`.

## License

This project is licensed under the MIT License.