# Puppeteer Web Scraper

A modern Next.js application that uses Puppeteer Core and Chrome AWS Lambda to scrape webpage titles and capture screenshots.

## Features

- 🎭 **Headless Browser Automation** - Uses Puppeteer Core with Chrome AWS Lambda
- 📸 **Screenshot Capture** - Takes full-page screenshots of any website
- 📝 **Title Extraction** - Extracts page titles automatically
- 🎨 **Modern UI** - Beautiful dark mode interface with smooth animations
- ⚡ **Fast & Efficient** - Optimized for serverless environments
- 🛡️ **Error Handling** - Comprehensive error handling and validation

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Enter a valid URL in the input field (e.g., `https://example.com`)
2. Click the "Scrape Website" button
3. Wait for the scraping process to complete
4. View the extracted title and screenshot

## API Route

### POST `/api/scrape`

Scrapes a webpage and returns the title and screenshot.

**Request Body:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "success": true,
  "title": "Example Domain",
  "screenshot": "data:image/png;base64,...",
  "url": "https://example.com"
}
```

**Error Response:**
```json
{
  "error": "Failed to scrape the webpage",
  "details": "Error message details"
}
```

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Puppeteer Core** - Headless browser automation
- **Chrome AWS Lambda** - Minimal Chromium executable
- **CSS3** - Modern styling with animations

## Project Structure

```
puppert-core/
├── app/
│   ├── api/
│   │   └── scrape/
│   │       └── route.ts      # API endpoint for scraping
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page component
├── next.config.js            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## Configuration

The `next.config.js` file is configured to handle Puppeteer Core and Chrome AWS Lambda as external packages for optimal serverless deployment.

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Notes

- The scraper uses a 30-second timeout for page navigation
- Screenshots are captured as PNG images and returned as base64-encoded data URLs
- The browser waits for network idle before capturing to ensure the page is fully loaded

## License

MIT
