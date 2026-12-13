# My Portfolio

## About the Project

This is my personal portfolio, created as part of my Frontend Development course at Nackademin.

The website introduces my background, technical skills and projects as an aspiring .NET developer. It also provides access to my CV and contact information.

## Technologies and Tools

- HTML5
- CSS3
- JavaScript
- Google Fonts (typography)
- Open-Meteo API
- Git & GitHub
- Visual Studio Code

## Development Methods and Principles

- **Mobile-first approach:** I started by designing the layout for smaller screens and then used media queries to adapt it for tablets and desktop screens.

- **Modular CSS structure:** I organized my CSS into separate files based on the website's sections, making the code easier to navigate, maintain and update.

- **Semantic HTML:** I used semantic elements such as `header`, `nav`, `main`, `section`, `article`, `figure` and `footer` to create a clear page structure and improve accessibility.

- **CSS custom properties:** I defined reusable colors and other design values in `:root` to maintain a consistent design and make future changes easier.

- **Flexbox and CSS Grid:** I used Flexbox and CSS Grid to organize and position elements. Alignment, spacing and column properties helped me create responsive layouts.

- **API integration:** I used JavaScript and the Open-Meteo API to fetch current weather data for Stockholm. Weather codes are interpreted to display corresponding weather conditions and illustrations.

- **JavaScript interactivity:** I created a mobile navigation menu that opens and closes when clicked. The menu closes automatically when a navigation link is selected, and `aria-expanded` reflects its state.

- **Form validation:** I used JavaScript to validate required fields, whitespace-only entries and email format. The form displays error messages for invalid input.

## Features

- **Home:** Introduction and personal presentation.
- **About Me:** My background, career journey and interests.
- **Skills:** Technologies and tools I have worked with.
- **Projects:** Selected projects with descriptions and GitHub links.
- **References:** Available upon request.
- **Contact:** Contact information and a demo form with input validation.
- **CV:** Downloadable PDF resume.
- **Weather Widget:** Current weather in Stockholm, including temperature, weather conditions and illustrations.
- **Responsive Navigation:** Mobile hamburger menu and sticky header.
- **Footer:** Additional navigation and social links.

## Getting Started

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser or use the Live Server extension in VS Code.

## Known Limitations

- The contact form is currently a demonstration and does not send actual messages.
- The weather widget requires an internet connection to retrieve current weather data from Open-Meteo.
