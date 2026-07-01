# Leet Password Transformer

A lightweight Chrome Extension that converts words into deterministic leet-style passwords.

Unlike traditional password generators, this extension always produces the same output for the same input. This makes passwords easier to remember while still applying character substitutions, symbols, numbers, and uppercase transformations.

## Features

* Deterministic password transformation
* Leet character substitution
* Instant transformation while typing
* One-click clipboard copy
* Fully offline
* No analytics
* No tracking
* No external API calls

## Examples

developer → d3v3l0p3r;
password → p@$$w0rd;
raNdom → r@Nd0m;

## Transformation Rules

### Leet Mapping
a → @;
b → 8;
e → 3;
g → 9;
h → #;
i → !;
o → 0;
s → $;
t → 7;
x → %;
z → 2;

## Project Structure

```text
css/
└── popup.css

js/
├── clipboard.js
├── config.js
├── popup.js
├── transformer.js
popup.html
manifest.json
```

## Installation

1. Open Chrome
2. Navigate to chrome://extensions
3. Enable Developer Mode
4. Click Load unpacked
5. Select the project folder

## Privacy

All transformations are performed locally in the browser.
No data is collected, stored, or transmitted.

## Author

Mesbaul Islam

## License

MIT
