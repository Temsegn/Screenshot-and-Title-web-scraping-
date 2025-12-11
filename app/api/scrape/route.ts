import { NextRequest, NextResponse } from 'next/server';

// Use dynamic import for puppeteer
let puppeteer: any;

async function getPuppeteer() {
    if (!puppeteer) {
        // Dynamic import to avoid bundling issues
        puppeteer = await import('puppeteer');
    }
    return puppeteer;
}

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
    let browser = null;

    try {
        const body = await request.json();
        const { url } = body;

        // Validate URL
        if (!url) {
            return NextResponse.json(
                { error: 'URL is required' },
                { status: 400 }
            );
        }

        try {
            new URL(url);
        } catch (error) {
            return NextResponse.json(
                { error: 'Invalid URL format' },
                { status: 400 }
            );
        }

        // Get puppeteer instance
        const puppeteerModule = await getPuppeteer();
        const puppeteerInstance = puppeteerModule.default || puppeteerModule;

        // Launch browser
        browser = await puppeteerInstance.launch({
            headless: 'new',
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-gpu',
                '--disable-web-security',
                '--disable-features=IsolateOrigins,site-per-process'
            ],
            timeout: 30000
        });

        const page = await browser.newPage();

        // Set user agent
        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

        // Set timeouts
        page.setDefaultNavigationTimeout(20000);
        page.setDefaultTimeout(20000);

        // Navigate to URL
        await page.goto(url, {
            waitUntil: 'domcontentloaded',
            timeout: 20000
        });

        // Wait a bit for page to settle
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Get title
        const title = await page.title();

        // Take screenshot
        const screenshot = await page.screenshot({
            type: 'png',
            encoding: 'base64',
            fullPage: false
        });

        await browser.close();

        return NextResponse.json({
            success: true,
            title,
            screenshot: `data:image/png;base64,${screenshot}`,
            url,
            timestamp: new Date().toISOString()
        });

    } catch (error: any) {
        if (browser) {
            try {
                await browser.close();
            } catch (e) {
                console.error('Error closing browser:', e);
            }
        }

        console.error('Scraping error:', error.message);

        // More specific error handling
        if (error.message.includes('Cannot find module')) {
            return NextResponse.json(
                {
                    error: 'Puppeteer not found',
                    details: 'Please run: npm install puppeteer',
                    fix: 'Run "npm install puppeteer@21.11.0" in your project directory'
                },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                error: 'Failed to scrape webpage',
                details: error.message || 'Unknown error'
            },
            { status: 500 }
        );
    }
}

// GET method for testing
export async function GET() {
    try {
        // Test if puppeteer can be loaded
        const puppeteerModule = await import('puppeteer');
        return NextResponse.json({
            status: 'ready',
            message: 'Scraping API is running',
            puppeteer: 'available',
            usage: 'POST /api/scrape with JSON body: {"url": "https://example.com"}'
        });
    } catch (error: any) {
        return NextResponse.json({
            status: 'error',
            message: 'Puppeteer not available',
            error: error.message,
            fix: 'Run: npm install puppeteer'
        }, { status: 500 });
    }
}