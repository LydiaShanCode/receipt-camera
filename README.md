# Lucky 27

[Read the build guide](https://receipt-camera-eosin.vercel.app/guide/) for the camera, receipt renderer, printer setup and instructions for running a fork.

A New Year's photo booth with a private, in-browser camera and thermal receipt. Serve the folder over HTTPS or localhost for camera access. No build step required.

The camera captures video frames only. Guests can also import a photo. Fill one or more resolutions and capture or tap Make receipt. Start over clears the current guest. The illustration uses a fictional generated sample photo.

## Reprint saved receipts

Choose **Print saved receipt** on the home screen, select the printer, then choose one or more PNG or JPEG files. Use the arrows to review each image. Print all sends the files in preview order through USB or Bluetooth. System print and Save for Cabaro handle the displayed image individually. Interrupted transfers require checking the paper before retrying.

Images stay in the browser. Each entire image is fitted to the print width without adding a header, fortune or barcode. Crop any unwanted screenshot borders before importing.

## Printing

Open the HTTPS site in desktop Chrome. Select one printer at a time under Printer. Keep the tab open and in front while sending. The model preference persists across visits. Device connections last only in the current tab.

- Rongta RP326. Power on, connect USB, choose Rongta and Connect USB, then select the receipt printer. Print sample sends a 576-dot ESC/POS raster, feeds and cuts. If an installed driver holds the USB interface, use System print and select the 80 mm roll at 100% scale with no margins, headers or footers.
- Cabaro Mini. Turn on the printer, disconnect its companion app, choose Cabaro Mini and Connect Bluetooth, and select your printer. Experimental support for 384-dot GB01-family units with BLE service AE30 or AF30 and characteristics AE01 and AE02. Verify the sample on paper. Other models may use a different protocol. Save for Cabaro provides an image for the manufacturer's app.
- On iPhone Safari use the system print dialog for an AirPrint queue or share the PNG to the companion app. Direct USB and Bluetooth require browser device APIs.

After connection, Print sends to the selected printer. The app does not automatically retry partial jobs. Sent means the browser completed the writes. Physical hardware has not been tested.

## Source

- printers.js manages USB and Bluetooth connections and encodes GB01 print rows.

- app.js handles the camera, upload, reset and exports.
- receipt.js draws the logo, dithered portrait, items and barcode.
- fortunes.js matches themes in English locally and chooses a fortune and lucky numbers.
- index.html and style.css define the glass controls and camera illustration.

## Shared counter

The home screen shows successful direct receipt transfers across devices since tracking began. Samples, failed transfers, downloads and system print dialogs are excluded. The printer cannot confirm paper output. Each completed image in a batch counts separately.

The Vercel function at /api/prints sends only a shared counter key to Count API (countapi.mileshilliard.com). Preview and production use separate keys. This is a public, approximate counter, not an audited record. An outage may miss increments. The app never retries a transfer because of a counter failure. Local static servers without the function simply hide the count.

## Top resolutions

Open **Top resolutions** or visit /#popular to see the most frequent topics on shared receipts across devices. Each topic counts once per completed receipt, even if multiple lines match. Topic sharing is on by default. Guests can uncheck it before making a receipt. The first shared submission is final. Edits, fortune shuffles and reprints do not add votes. Start over restores the default for the next guest.

Matching runs locally against English keywords in topics.js. Only recognized topic IDs go to /api/topics. The function increments a separate public Count API key for each topic. No guest text, names or images are sent. Unmatched topics and older receipts are absent. Counts are approximate and can be affected by outages or manual requests. Rankings can be cached for 30 seconds.
