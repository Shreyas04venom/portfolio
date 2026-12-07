import React from "react";

/**
 * Check if WebGL (1 or 2) is supported and context can be created.
 */
export const isWebGLAvailable = () => {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl && typeof gl.getParameter === "function");
  } catch (e) {
    return false;
  }
};

/**
 * Robust Error Boundary to catch WebGL context errors and render a graceful fallback.
 */
export class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.warn(
      `[CanvasErrorBoundary] WebGL canvas "${this.props.name || "3D Canvas"}" failed to render:`,
      error?.message || error
    );
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback !== undefined ? this.props.fallback : null;
    }
    return this.props.children;
  }
}

export default CanvasErrorBoundary;
