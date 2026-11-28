PUT YOUR ORIGINAL PORTRAIT PHOTO HERE
=====================================

1. Copy your original photo into this folder and name it:
     portrait.jpg   (portrait.png / portrait.jpeg / portrait.webp also work)

2. From the project root, run:
     npm run photo

   This auto-orients (EXIF), crops nothing, resizes to max 1400px wide,
   and writes optimized files to:
     public/portrait.jpg   (used by the site by default)
     public/portrait.webp  (optional, smaller — switch in src/data/config.ts)

3. Refresh the site. The hero portrait updates automatically.

Tips for a great result:
- Use a 4:5 vertical photo (e.g. 1200x1500). The frame crops with object-fit: cover.
- Face in the upper-middle of the frame; adjust `photo.objectPosition` in
  src/data/config.ts if your face sits higher/lower (default "50% 30%").
- Good lighting, plain background, professional attire works best.
