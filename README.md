# CodeHaven website

The website for CodeHaven: custom websites for Sydney's local businesses.

It's plain HTML, CSS and JavaScript. There are no frameworks, no build step and nothing to install, so any page can be opened straight in a browser.

## What's where

| Path | What it is |
| --- | --- |
| `index.html` | Homepage |
| `contact.html` | Contact page with the enquiry form |
| `privacy.html` | Privacy policy (a plain-English draft to check before going live) |
| `demos/*/index.html` | "Coming soon" pages for the four demo sites. Each full demo will replace its page at the same address. |
| `404.html` | "Page not found", shown for any address that doesn't exist |
| `styleguide.html` | The shared colours, type and buttons on one page. Not linked from the site, and Google is asked not to list it. |
| `css/styles.css` | All the styles, written phone first and in page order |
| `js/main.js` | Small extras: the phone menu, the pause button on moving demos, the monthly/yearly care plan switch |
| `js/contact.js` | Checks and sends the contact form |
| `fonts/` | Space Grotesk, Geist and Geist Mono, hosted with the site. Licences are in `fonts/LICENSES.md`. |
| `assets/brand/` | The Code/Haven logo (dark and white) and the icon |
| `assets/` | The phone home-screen icon and the image shown when a link is shared |
| `favicon.ico`, `robots.txt`, `sitemap.xml` | Browser tab icon and files for search engines |

## Preview it

**On your computer:** open `index.html` in a browser. For the closest match to the live site, run a small local server from this folder:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

**On your phone:** with the server above running and your phone on the same wifi, open `http://YOUR-COMPUTER-IP:8000` on the phone. On a Mac you can find the IP under System Settings > Wi-Fi > Details.

## Placeholders to fill in

Search the project for `[` to find every one.

- **ABN:** `[00 000 000 000]` in the About section and in the footer of every page
- **Phone number:** `[Your phone number]`, and `tel:[YOUR-PHONE-NUMBER]` in the links next to it. Use the international format in links, for example `tel:+61412345678`.
- **Suburb:** `[your suburb]` in the footer of every page
- **Client testimonial:** the quote, `[Owner's name]`, `[Salon name]` and `[Suburb]` in the About section. Ask your client before you use their words.
- **Contact form key:** `[YOUR-WEB3FORMS-ACCESS-KEY]` in `contact.html` (see below)

The founding offer appears twice on the homepage (hero and pricing). Delete both lines, marked with a comment, after your first 5 clients.

## Contact form

The form is sent by [Web3Forms](https://web3forms.com). The free plan covers 250 messages a month.

1. Go to https://web3forms.com, enter the email address that should receive enquiries, and they'll email you an access key.
2. In `contact.html`, replace `[YOUR-WEB3FORMS-ACCESS-KEY]` with that key.
3. Send yourself a test message from the live site.

The key is meant to sit in the page: it can only send messages to your inbox. Until the key is added, the form shows a polite error with your email address instead of sending.

## Checks before each change goes live

- The page works on a phone 390px wide, with nothing cut off or sideways scrolling.
- Everything works with a keyboard: Tab shows a focus ring on every link, button and field.
- With "Reduce motion" turned on (iPhone: Settings > Accessibility > Motion), nothing moves.
- Text stays readable against its background. The colours in `styleguide.html` already pass.
