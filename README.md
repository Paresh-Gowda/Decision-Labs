# Decision Labs

## 🔗 Live Demo
[View Project](https://decisionlabs-project.vercel.app/)

Decision Labs is a React-based decision-support application built using Vite. It helps users make informed decisions under uncertainty by simulating thousands of possible outcomes using Monte Carlo simulation. Users can define input ranges such as low, likely, and high values to explore different decision scenarios.

The application provides interactive result visualizations, including risk analysis, probability of loss, median outcomes, downside and upside percentiles, and sensitivity rankings. Users can compare multiple options, review previous analyses, and explore predefined templates for college events, equipment buy-vs-rent decisions, and small businesses.

Decision Labs also includes seeded simulations for reproducible results, local storage for saving analysis history, calibration tools, and PDF decision reports. Its responsive React interface is designed to make complex decisions easier to understand through clear dashboards, charts, and structured insights.

## Project structure

```text
Decision-Labs/
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   │
│   ├── data/
│   │   └── templates.js
│   │
│   ├── lib/
│   │   ├── simulation.js
│   │   └── storage.js
│   │
│   └── pages/
│
├── index.html
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```