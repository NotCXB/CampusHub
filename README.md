# CampusHub

[Open CampusHub on GitHub Pages](https://notcxb.github.io/CampusHub/)

CampusHub is a tool which allows students to organise their weekly schedule. It displays information such as the weather, assignment due dates and campus events to help students determine their plans.

## Using CampusHub

| Page | Description |
| --- | --- |
| Dashboard | Displays the latest New York City temperature, next three incomplete assignments and maximum of three upcoming events. There is also a shortcut link for further details. |
| Planner | Add new tasks with subject, course and deadline using the **Add task** button. Tasks can be completed/uncompleted or deleted. |
| Campus Map | Filter locations based on categories. Click **All** to view all locations again. A dummy map will always be displayed for reference. |
| Resources | Search resources based on resource title/provider. To search for books, provide the book title in the second field and click **Search books**. This will display up to eight results from Open Library. |
| Events | View a list of sample upcoming events sorted by date. Old events are removed from the list. |
| Settings | Set your name and toggle themes. **Reset preferences** will reset settings but keep assignments. |

The planner and user preferences are stored in the browser's local storage. Removing cache/data from the browser will delete them. Local testing and deployed version will have different local storages.

## Technologies

- Uses semantic HTML5 including labelled form elements, meaningful descriptions for maps, skip link and real time update.
- Bootstrap 5.3.3 via jsDelivr CDN used for components like cards, buttons, form controls and responsive grid system. CSS written using Grid, Flexbox and Media Queries to style pages and navigation bar.
- JavaScript implemented using ES6 Modules, DOM events (input/click/change/submit), Fetch API and localStorage.
- Temperature fetched from [Open-Meteo](https://open-meteo.com/) (in Fahrenheit). Book submissions sent to [Open Library](https://openlibrary.org/). If these services fail, appropriate messages are shown to users.

## Run locally

Prerequisites : Git and Python 3

Use the following commands in a terminal window:

~~~sh
git clone https://github.com/NotCXB/CampusHub.git
cd CampusHub
python -m http.server 8000 --bind 127.0.0.1
~~~

Visit [local dashboard](http://127.0.0.1:8000/). Replace `python` with `python3` if necessary. Running a simple web server will enable browser support for JS modules. Requires internet connection for fetching external libraries and APIs. No build process nor API key required. Stop the server using Ctrl+C

## Deploy on GitHub Pages

1. Push the project on main branch including index.html in root folder.
2. Go to **Settings > Pages** in the repo. On **Build and deployment** tab choose **Deploy from a branch**.
3. Select **main** and **/ (root)** and deploy. Any changes pushed to main will be deployed.
4. After the deployment is done go to the site url and test the different pages and features like maps, weather and books search. Remember to use relative paths for everything inside /CampusHub/.

## Testing

Use chrome dev tools device toolbar to test responsive design on different sizes (320, 390, 768 and 1440 pixels) in both themes. Test that all links are displayed correctly and there is no horizontal scroll. Also test skip link using Tab and Enter keys.

Test adding a large assignment, reloading and marking it as completed to see if it disappears from the dashboard. Remove it from planner.

Try all map filters. Search for something that does not exist. Search open library for Dune.

Test persistence of settings when reloading the page.

## Future improvements

- Update js/data.js example places and assets/campus-map.svg image to actual campus data and map.
- Integrate with campus calendar for events to ensure events remain up-to-date once the demo period has passed.
- Allow configuration of weather location (currently hardcoded in js/dashboard.js).
- Export assignments to calendar