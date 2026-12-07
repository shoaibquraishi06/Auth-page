# Rahul Pandey – Login & Registration UI

Responsive frontend implementation of login and registration forms for a customer portal.

## Scope
This is a **frontend-only static preview** built with semantic HTML5, CSS3 and vanilla JavaScript (ES6+), as requested in the assignment. It does not implement authentication, account creation, a backend, or database integration.

## Features
- Responsive login and registration pages
- Client-side required-field and email validation
- Password length and password-match validation
- Show/hide password control
- Terms checkbox validation
- Inline, accessible validation feedback
- Responsive desktop, tablet and mobile layouts
- No credentials are stored or transmitted

## Run locally
No build tools or package installation are required.

1. Download or clone the project.
2. Open `index.html` in a browser, or use VS Code Live Server.
3. Use the registration link to open `register.html`.

## Project structure
```text
.
├── index.html
├── register.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── common.js
│   ├── login.js
│   └── register.js
└── README.md
```

## Important
A successful validation message only confirms that the entered values pass browser-side checks. It does not verify identity, create an account, or establish an authenticated session.
