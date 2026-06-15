# Error Boundary Demo

This project demonstrates how to use React Error Boundaries to prevent a single component crash from breaking the entire application.

## Features
- Custom `ErrorBoundary` class component
- Uses `getDerivedStateFromError` and `componentDidCatch`
- Simulated API failure using `BrokenWeatherWidget`
- Fallback UI prevents full‑app crashes
- Normal widget continues working even when another widget fails

## How to Run
1. Install dependencies:
npm install

2. Start the development server:
npm run dev


## Test Cases Demonstrated in Video

### Normal Cases
1. Normal WeatherWidget renders correctly  
2. App loads all sections without errors  
3. ErrorBoundary renders children normally when no error occurs  

### Edge Cases
1. BrokenWeatherWidget throws an error → fallback UI appears  
2. ErrorBoundary prevents the rest of the dashboard from disappearing  
3. Multiple ErrorBoundaries isolate multiple failing widgets independently  

## Submission
- GitHub repo link  
- Video demonstration link (YouTube, public or unlisted)
