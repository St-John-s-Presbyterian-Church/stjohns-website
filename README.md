# St John's Presbyterian Church website – Version 1

A lightweight static website designed for GitHub + Netlify, with Decap CMS planned for content editing.

## Files
- `index.html` – public website
- `styles.css` – responsive navy / antique gold / ivory design
- `script.js` – mobile navigation and current year
- `admin/` – Decap CMS interface and configuration
- `content/` – editable website content
- `assets/images/` – image location (use compressed web images)

## Before deployment
1. Create a church-owned GitHub account and a repository.
2. Upload the contents of this folder to the repository's `main` branch.
3. Connect the repository to Netlify and deploy the site.
4. Replace `YOUR-GITHUB-ACCOUNT/YOUR-REPOSITORY` in `admin/config.yml`.
5. Replace the Netlify placeholder URL in `admin/config.yml`.
6. Configure GitHub OAuth in Netlify for Decap CMS. Do not put OAuth secrets in this repository.
7. Test `/admin/` and invite only authorised editors.

## Important CMS authentication note
Decap CMS is open source, but the GitHub backend needs an authentication provider. Netlify's Git Gateway is deprecated for new configurations. This starter uses Decap's GitHub backend with Netlify's documented OAuth-provider flow. Every editor using this configuration will need GitHub access to the repository. If church editors should not have GitHub accounts, we must choose and configure a different authentication arrangement before calling the CMS complete.

## Images and storage
Compress photographs before uploading (WebP or JPEG, ideally around 150–300 KB each for ordinary gallery images). Avoid uploading full-resolution originals into the Git repository. A large photo archive can increase repository size and use hosting bandwidth. This starter stores CMS media in `assets/images`; an external free image-storage option can be considered if the archive grows, after checking its limits and terms.

## Current content status
This is a first public-facing prototype, not yet the finished live website. Replace illustrative placeholders and verify historical wording before publishing. The ministerial vacancy is included as requested. Elder names, photographs, contact details, belief statement, social links and church photos remain to be supplied.

## Deliberately excluded
A sermon archive / latest sermon feature is not included in this version, in line with the later project decision to avoid creating an ongoing sermon administration burden.
