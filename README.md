# SheetToQuote examples

Turn JSON or spreadsheet rows into PDF quotes with [SheetToQuote](https://sheettoquote.com/?utm_source=github). Each successful example request uses one PDF from your plan.

## Python or Node.js

1. [Create an API key](https://sheettoquote.com/dashboard?from=docs&utm_source=github#api). Set it as `SHEETTOQUOTE_KEY` in your environment. Keep the key out of source files.
2. Open [quote.json](quote.json). Two book designs at $1,250.50 each give a total of **$2,501.00**.
3. Run one command from this folder. Both examples use only the standard library.

| Runtime | Command | Output |
| --- | --- | --- |
| Python 3.9+ | `python3 quote.py` | `python-quote.pdf` |
| Node.js 20+ | `node quote.mjs` | `node-quote.pdf` |

The scripts send the sample to `POST /v1/quotes` and save the PDF locally. Move the output before running the same script again.

## Make

1. [Open the SheetToQuote template in Make](https://www.make.com/en/integration/25878-generate-a-pdf-quote-from-json-with-sheettoquote?templatePublicId=25878) and choose **Create new scenario from template**. You can also import [sheettoquote.make.json](sheettoquote.make.json) into a new scenario. If the import shows **API key (Legacy)**, switch to **API key**.
2. Open the HTTP module and create a connection. Enter `Bearer`, one space and your [SheetToQuote key](https://sheettoquote.com/dashboard?from=make&utm_source=github#api) in **API key**. Keep the key in the `Authorization` header.
3. Add `https://sheettoquote.com` to **Allowed service origins**. Save the connection and the HTTP module.
4. Select **Run once** to generate the **$2,501.00** quote. Map the response body to a file storage step to save the PDF.

[Make setup guide](https://sheettoquote.com/integrations/make?utm_source=github)

## n8n and Google Sheets

Import [sheets.n8n.json](sheets.n8n.json) into n8n. In **Generate PDFs**, create an HTTP Bearer Auth credential and paste the key into the token field. Run the sample and open **Binary → data**. The 22 line items total **$19,266.12** including tax.

To read your spreadsheet, import [sheets.csv](sheets.csv) into Google Sheets and replace **Example rows** with a Google Sheets **Get Row(s)** node. Keep all rows for each quote number together. [n8n setup guide](https://sheettoquote.com/integrations/n8n?utm_source=github)

## Retrying a request

For automatic retries, set an explicit `issued` date in YYYY-MM-DD format and use a unique `Idempotency-Key` header per job. Identical retries within 24 hours count once. [API reference](https://sheettoquote.com/docs?utm_source=github)
