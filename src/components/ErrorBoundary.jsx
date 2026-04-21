import { Component } from "react";


export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div
          role="alert"
          style={{
            margin: "2rem auto",
            maxWidth: 480,
            padding: "2rem",
            borderRadius: 14,
            border: "0.5px solid #f09595",
            background: "#fff8f8",
            textAlign: "center",
            fontFamily: "inherit",
          }}
        >
          <p style={{ fontSize: 18, fontWeight: 600, color: "#a32d2d", marginBottom: 8 }}>
            Xəta baş verdi
          </p>
          <p style={{ fontSize: 13, color: "#6b6b67", marginBottom: 20 }}>
            {this.state.error?.message ?? "Naməlum xəta"}
          </p>
          <button
            onClick={this.handleReset}
            style={{
              fontSize: 13,
              padding: "6px 18px",
              borderRadius: 8,
              border: "0.5px solid #85b7eb",
              background: "#e6f1fb",
              color: "#185fa5",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            Yenidən cəhd et
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}