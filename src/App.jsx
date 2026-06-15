import ErrorBoundary from "./ErrorBoundary";
import WeatherWidget from "./WeatherWidget";
import BrokenWeatherWidget from "./BrokenWeatherWidget";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "40px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ maxWidth: "600px" }}>
        <h1>Social Dashboard</h1>

        <h2>Normal Widget</h2>
        <WeatherWidget />

        <h2>Weather Widget with Error Boundary</h2>
        <ErrorBoundary>
          <BrokenWeatherWidget />
        </ErrorBoundary>

        <h2>Rest of the Dashboard</h2>
        <p>This content stays visible even when the widget crashes.</p>
      </div>
    </div>
  );
}

export default App;
