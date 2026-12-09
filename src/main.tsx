import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './theme.css'

// Create strict mode wrapper for development
const StrictModeWrapper = import.meta.env.DEV
  ? ({ children }: { children: React.ReactNode }) => <React.StrictMode>{children}</React.StrictMode>
  : ({ children }: { children: React.ReactNode }) => <>{children}</>;

// Render the app with error handling
const renderApp = () => {
  try {
    const rootElement = document.getElementById("root");
    if (!rootElement) throw new Error("Root element not found");

    const root = createRoot(rootElement);
    root.render(
      <StrictModeWrapper>
        <App />
      </StrictModeWrapper>
    );
  } catch (error) {
    console.error("Failed to render application:", error);
    // Display fallback UI for critical errors
    const rootElement = document.getElementById("root");
    if (rootElement) {
      rootElement.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;text-align:center;padding:20px;background:#090909;">
          <h1 style="color:#e32636;font-size:24px;margin-bottom:16px;">Something went wrong</h1>
          <p style="color:#a5a5a5;margin-bottom:24px;">We're having trouble loading the application. Please try refreshing the page.</p>
          <button onclick="window.location.reload()" style="background:#e32636;color:white;border:none;padding:8px 16px;cursor:pointer;">
            Refresh Page
          </button>
        </div>
      `;
    }
  }
};

// Initialize the app
renderApp();
