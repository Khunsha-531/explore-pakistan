# Explore Pakistan

Explore Pakistan is a tourism website designed to introduce visitors to the beautiful destinations, cultural heritage, and natural landscapes of Pakistan. It helps users discover popular places, explore travel information, and learn more about different regions of the country. Built for the Application of ICT semester project (BSIT I, Air University).

## Features
- Sticky navigation with smooth scrolling and a mobile menu
- Destination guides for Hunza, Skardu, Swat, Lahore and Gwadar
- Category filter and a wishlist saved in the browser (localStorage)
- Best Time to Visit picker, trip budget estimate and destination quiz
- Culture and travel tips section
- Official website links on every destination card
- "Before you go" section: helpline numbers, road and weather links, a saved documents checklist
- Best Time picker explains each month; budget estimate splits into stay, food, transport and activities with adjustable shares
- "Book your trip" section: per-destination links to official and trusted booking sites for stays, flights, buses, trains and tours
- Print or save the trip plan as a PDF
- Works offline after the first visit (service worker; needs localhost or https, not a plain file)
- Gallery with a lightbox (arrow keys and Esc work)
- Dark/light theme, scroll progress bar, responsive layout, validated contact form

## Run locally
1. Clone the repository: `git clone [https://github.com/Khunsha-531/explore-pakistan.git](https://github.com/Khunsha-531/explore-pakistan.git)`
2. Open the folder in VS Code.
3. Right-click `index.html` and choose Open with Live Server (or just open the file in a browser).

## Project structure
```
explore-pakistan/
├── index.html
├── css/style.css
├── js/script.js
├── images/      (destination and landmark photos)
├── docs/        (project planning and documentation)
└── README.md
```

## Technologies
HTML5, CSS3 (variables, grid, flexbox, media queries), vanilla JavaScript, Git and GitHub.

## Notes
- - The `images/` folder contains photos of destinations and landmarks used throughout the website: `hunza.jpeg`, `skardu.jpeg`, `swat.jpeg`, `lahore.jpeg`, `gwadar.jpeg`, `baltit-fort.jpeg`, `walled-city.jpeg`, `deosai.jpeg`. Resize to about 1400px wide and under 400 KB each.
- Photo credits: list the photographer and source for every image here.
- Budget figures are rough estimates, not real prices.

## Official sources used for destination links
Checked on 20 December 2026. Re-check before final submission, as government sites move pages.
- Skardu: https://tourismdept.gbit.gov.pk/tour/id/3 (Deosai)
- Swat: https://kptourism.com/ (Khyber Pakhtunkhwa Culture and Tourism Authority)
- Lahore: https://walledcitylahore.gop.pk/ and https://whc.unesco.org/en/list/171/
- Gwadar: https://gda.gov.pk/places-to-visit-in-gwadar/ (Gwadar Development Authority)

## Booking sources
Walled City Authority tour, hotel and cab pages; Serena Hotels (Hunza, Altit, Shigar); Booking.com (recommended on the Gilgit-Baltistan tourism FAQ); PIA, Airblue, AirSial; Sastaticket; Daewoo Express; Pakistan Railways.
Bus routes vary, so check that Daewoo serves your route. Some government sites could not be opened from the build environment (kptourism.com, nha.gov.pk, pmd.gov.pk): click each once before submission.

## Project Goals

- Showcase the natural beauty and tourist destinations of Pakistan.
- Introduce visitors to Pakistan's culture and historical heritage.
- Help users discover interesting places and plan their travels.
  
## Team
Student-Roll number
Muqadass Jilani-2601493
Khunsha Aslam-2601531
Hira Khalil-2601541
Wareesha Amer-2605262
