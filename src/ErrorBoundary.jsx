import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Error caught by ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "20px", background: "#fee", borderRadius: "8px" }}>
          <h2>⚠️ Widget Temporarily Unavailable</h2>
          <p>Something went wrong, but the rest of the dashboard is still working.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
