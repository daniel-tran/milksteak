# Milksteak

A sample Chrome extension that uses the `chrome.devtools.network` API

This was made mostly out of necessity since [the official Google documentation on this API](https://developer.chrome.com/docs/extensions/reference/api/devtools/network) isn't super intuitive and the only sample extension provided is [this one in the `_archive` directory]( https://github.com/GoogleChrome/chrome-extensions-samples/tree/main/_archive/mv2/api/devtools/network/chrome-firephp) which doesn't seem to work anyway, plus no additional samples are currently provided in https://developer.chrome.com/docs/extensions/samples

## How to install

1. Install Google Chrome
2. Navigate to the extensions page (`chrome://extensions/`) and enable the "Developer mode" option
3. Clone this repository, or download it as a ZIP file & unzip the file
4. Click on "Load unpacked"
5. Select the directory where this repository exists on your machine
6. You should see Milksteak appear in the list of installed extensions

## How to use after installing

1. In a Google Chrome window, press F12 or right click and select the "Inspect" option
2. In the list of panels, navigate to the "Milksteak" panel (you may need to press the `>>` button to expand the full list of DevTools panels)
3. Follow the steps on the page