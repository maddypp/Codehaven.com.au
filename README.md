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
| `.nojekyll` | Tells GitHub Pages to publish the files exactly as they are, with no build step |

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

## Going live on GitHub Pages

The site is published from the `main` branch with GitHub Pages, at codehaven.com.au. On a free GitHub account, Pages only publishes public repositories, so this repository has to be public. Nothing in it is secret: the Web3Forms key is made to sit in the page.

Merge the pull requests first, then:

1. **Make the repository public:** Settings > General, then at the bottom under Danger Zone, **Change visibility** to Public.
2. **Turn on Pages:** Settings > Pages. Under "Build and deployment", set Source to **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**. After a minute or two the site shows at https://maddypp.github.io/codehaven-website/.
3. **Add the domain on GitHub before touching DNS:** still in Settings > Pages, type `codehaven.com.au` under **Custom domain** and click **Save**. GitHub adds a `CNAME` file to `main` for you.
4. **Verify the domain (recommended):** click your profile picture > Settings > Pages > **Add a domain**, enter `codehaven.com.au`, and add the TXT record GitHub shows you at your domain registrar. Once it has had time to spread, click **Verify**. Keep that TXT record afterwards. This stops anyone else on GitHub from publishing on your domain.
5. **Point the domain at GitHub:** in your registrar's DNS settings for codehaven.com.au, remove any parking or default website records for `@` and `www`. Keep any MX and TXT records you use for email. Then add these:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | AAAA | @ | 2606:50c0:8000::153 |
   | AAAA | @ | 2606:50c0:8001::153 |
   | AAAA | @ | 2606:50c0:8002::153 |
   | AAAA | @ | 2606:50c0:8003::153 |
   | CNAME | www | maddypp.github.io |

   Don't add a wildcard (`*`) record. It would let someone else take over parts of your domain.
6. **Turn on HTTPS:** DNS changes can take up to 24 hours. When Settings > Pages shows the DNS check passed, tick **Enforce HTTPS**.
7. Open https://codehaven.com.au and https://www.codehaven.com.au on your phone and check both load the site.

After that, every pull request you merge into `main` goes live within a few minutes. GitHub's limits are far above what this site needs: up to 1 GB per site and about 100 GB of visits a month.

GitHub's own guides: [publishing from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [verifying a domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).

## Checks before each change goes live

- The page works on a phone 390px wide, with nothing cut off or sideways scrolling.
- Everything works with a keyboard: Tab shows a focus ring on every link, button and field.
- With "Reduce motion" turned on (iPhone: Settings > Accessibility > Motion), nothing moves.
- Text stays readable against its background. The colours in `styleguide.html` already pass.
