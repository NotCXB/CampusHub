# CampusHub

[Open CampusHub on GitHub Pages](https://notcxb.github.io/CampusHub/)

CampusHub helps students plan their week. The dashboard brings assignment deadlines, upcoming campus activities and current weather together so students can decide what to work on and where to go next.

## Using CampusHub

| Page | What you can do |
| --- | --- |
| Dashboard | Check the current New York City temperature, the next three unfinished assignments and up to three upcoming events. Follow a quick link to see more. |
| Planner | Enter an assignment, course and due date, then select **Add task**. Check the box to mark it complete, uncheck it to reopen it or select **Delete** to remove it. |
| Campus Map | Choose a category to filter the location list. Select **All** to restore the full directory. The illustrative map stays visible for orientation. |
| Resources | Type a title or provider to filter the study links instantly. For books, enter a title in the second field and select **Search books** to find up to eight Open Library matches. |
| Events | Browse upcoming sample events in date order. Past events disappear automatically. |
| Settings | Save a display name and choose a light or dark theme. **Reset preferences** leaves assignments intact. |

Tasks and preferences stay in this browser's local storage. Clearing site data removes them. The local preview and the published site have separate storage.

## Technologies

- Semantic HTML5 with labeled forms, descriptive map text, a keyboard skip link and live status updates.
- Bootstrap 5.3.3 from jsDelivr for cards, buttons, forms and responsive columns. Custom CSS uses Grid, Flexbox and media queries for navigation and page layouts.
- JavaScript modules with input, click, change and submit events, the Fetch API and localStorage.
- [Open-Meteo](https://open-meteo.com/) supplies the temperature in Fahrenheit. [Open Library](https://openlibrary.org/) receives submitted book titles. Both features show a message when unavailable.

## Run locally

Install Git and Python 3, then run these commands in a terminal.

~~~sh
git clone https://github.com/NotCXB/CampusHub.git
cd CampusHub
python -m http.server 8000 --bind 127.0.0.1
~~~

Open [the local dashboard](http://127.0.0.1:8000/). Use python3 in place of python if needed. Serving the folder over HTTP lets the browser load JavaScript modules. Internet access is needed for Bootstrap and the live services. No build step or API keys are required. Press Ctrl+C to stop the server.

## Deploy on GitHub Pages

1. Push the project to the main branch with index.html at the repository root.
2. In the repository, open **Settings > Pages**. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose **main** and **/ (root)**, then save. Subsequent pushes to main publish updates automatically.
4. Once the Pages deployment finishes, open the published URL. Visit each page and check the map, weather and book results. Keep internal paths relative so they work under /CampusHub/.

## Testing

In Chrome DevTools, toggle the device toolbar and try widths of 320, 390, 768 and 1440 pixels in both themes. Check that all navigation links are visible and pages fit without horizontal scrolling. Use Tab and Enter to test the skip link and form controls.

Add a long assignment, reload, mark it complete and confirm it leaves the dashboard. Delete it from the planner. Try each map filter, search for a resource with no matches and search Open Library for Dune. Check that saved preferences survive a reload.

## Future improvements

- Replace the sample locations in js/data.js and the illustration in assets/campus-map.svg with a verified campus directory and map.
- Connect the events list to a campus calendar so it stays current after the sample dates pass.
- Make the weather location configurable. The coordinates and city label currently live in js/dashboard.js.
- Add calendar export for assignments.
