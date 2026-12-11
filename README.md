# OxMOoaZz-X.github.io

Portfolio of Moaz Alaa El-Deen X, live at **https://oxmooazz-x.github.io**.
Plain HTML, CSS and JavaScript, hosted on GitHub Pages. The blog is built by GitHub Pages from Markdown files.

## Add a blog post (no code)

1. Open the `_posts` folder on GitHub, then **Add file → Create new file**.
2. Name the file `YYYY-MM-DD-short-title.md`, for example `2027-01-15-idor-in-profile-api.md`.
   Use English letters, numbers and dashes only. The date in the name is the post date.
3. Start the file with this header, then write the post in Markdown under it:

   ```
   ---
   title: "IDOR in a profile API"
   lang: en
   tags: [bug bounty, idor]
   summary: "One sentence shown in the blog list."
   ---
   ```

   Use `lang: ar` for a post written in Arabic. The page turns right-to-left by itself.
4. Click **Commit changes**. After a minute or two the post is live at `/blog/short-title/`,
   and it shows up on the Blog page, on the home page and in the terminal (`ls writeups`).

A full example is in `_drafts/example-post.md`. Files in `_drafts` are never published.

**Images:** upload them to `assets/posts/` (**Add file → Upload files**), then use
`![what the image shows](/assets/posts/your-image.png)` in the post.

**Before you publish a bug:** make sure it's fixed and the program allows disclosure,
and blur tokens, emails and internal hostnames in every screenshot.

### Markdown in one minute

| You write | You get |
|---|---|
| `## Heading` | a section heading |
| `**bold**` | **bold** |
| `` `code` `` | `code` |
| three backticks on their own line, code, three backticks | a code block |
| `- item` | a bullet list |
| `[text](https://link)` | a link |

## Edit text on the site

- English text lives in `index.html`, `network.html` and `blog.html`.
- Arabic text lives in `i18n.js`, under the same key as the English one (`data-i18n="..."` in the HTML).
  If you change one language, change the other too, or the two versions will differ.
- To add a certificate, copy an existing `<li>` line in the Certificates part of `index.html` and edit it.

Click the pencil icon on any file to edit it on GitHub, then **Commit changes**.

## Leave these alone

`posts.json`, `_layouts/` and `_config.yml` build the blog.
`robots.txt` and `x-files.txt` are part of the CTF flag hunt.
