# Park Finder

## The problem

When planning a road trip travelers needs to know which national parks are in the states they'll drive through because there are 62 parks spread across 31 states and territories. My page will let you type a state and show the parks there.

## Links

- Live: https://usnationalparkshackathon.netlify.app
- Repo: https://github.com/DonaldRoss5/Hackathon

## The plan

### Data

Dataset: `national-parks`

| Field                         | Example value                                                                                                                                   |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                          | 1                                                                                                                                               |
| `Name`                        | Acadia                                                                                                                                          |
| `Image`                       | https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Bass_Harbor_Head_Light_Station_2016.jpg/500px-Bass_Harbor_Head_Light_Station_2016.jpg |
| `Location`                    | Maine                                                                                                                                           |
| `Date established`            | February 26, 1919                                                                                                                               |
| `Area in acres`               | 49077.0                                                                                                                                         |
| `Recreation visitors in 2019` | 3437286.0                                                                                                                                       |
| `Description`                 | Covering most of Mount Desert Island and other coastal islands, Acadia features the tallest mountain on the Atlantic coast...                   |

Fields my page shows: `Name`, `Location`, `Recreation visitors in 2019`, and in Details also `Image`, `Date established`, `Area in acres`, `Description`.

### Sections

- The heading and the problem sentence
- A search box and a Search button
- A Details panel for the park you picked
- One card for every park that matches: name, state, visitors, and a Details button

### User action

- A visitor types a state and the page shows only the parks in that state.

## What changed

- The plan was one user action: search by state. That works, and I added a second feature: a Details button on each card that shows that park's photo, description, date established, and area (`find`).
- I ask the API for `limit=100` instead of 20, so all 62 parks arrive and a state search covers every park.
- The search uses `includes` on `Location`, so parks in more than one state
- I added the national parks dataset to my own data API, because it wasn't one of the three it came with.

## Where the data comes from

Code.org's Data Library, added to my own data API, Cloudflare:
