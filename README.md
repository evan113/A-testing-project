# Professional Academic Website (GitHub Pages Ready)

This repository contains a clean, professional personal academic website for **Dr. Evan Valdes**.

## Included pages
- `index.html`: Main profile site (about, research interests, current position, CV section, contact links)
- `cv.html`: Hosted CV page
- `cv-template.md`: Quick template you can fill and convert into `cv.pdf`
- `styles.css`: Visual design
- `script.js`: Profile photo upload + local storage preview

## Deploy on GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose:
   - **Source:** Deploy from a branch
   - **Branch:** `main` (or your default branch), folder `/root`
4. Save and wait for deployment.
5. Your site will appear at:
   - `https://<your-github-username>.github.io/<repository-name>/`

## Add your own photo
- Open the live site.
- Click **Upload profile photo** and choose your image.
- The image is stored in your browser's local storage.

If you want the image to be permanent for all visitors, add your headshot file to the repo (e.g. `assets/profile.jpg`) and update the image `src` in `index.html`.

## Add your CV PDF
- Add a file named `cv.pdf` at the repository root.
- Update `cv.html` to link/embed it if desired.
