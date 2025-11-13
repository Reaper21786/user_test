// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { Provider } from "react-redux";
import persistStore from "redux-persist/es/persistStore";
import { PersistGate } from "redux-persist/integration/react";
import { store } from "./redux/Store/index.ts";
import { Toaster } from "sonner";
import { registerSW } from "virtual:pwa-register";
import { env } from "./utils/Validation/zodValidation.ts";

// Register service worker
registerSW({
  immediate: true,
  onNeedRefresh() {
    if (confirm("New content available. Reload?")) {
      registerSW({ immediate: true });
    }
  },
  onOfflineReady() {
    console.log("PWA application ready to work offline");
  }
});

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <Provider store={store}>
    <PersistGate loading={"Loading..."} persistor={persistStore(store)}>
      <Toaster richColors position="top-center" />
      <App />
    </PersistGate>
  </Provider>
  // </StrictMode>
);

// Initialize stagewise toolbar in development mode only
if (env.VITE_REACT_APP_PRODUCTION === "development" && false) {
  const initStagewise = async () => {
    try {
      const { StagewiseToolbar } = await import("@stagewise/toolbar-react");

      // Create a separate container for the toolbar with isolated styles
      const toolbarContainer = document.createElement("div");
      toolbarContainer.id = "stagewise-toolbar-root";

      // Add CSS isolation to prevent style conflicts
      toolbarContainer.style.cssText = `
        all: initial;
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        z-index: 999999 !important;
        pointer-events: none !important;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif !important;
      `;

      // Add CSS reset specifically for the toolbar container
      const toolbarStyles = document.createElement("style");
      toolbarStyles.textContent = `
        #stagewise-toolbar-root * {
          all: unset;
          display: revert;
          box-sizing: border-box;
          pointer-events: auto;
        }
      `;
      document.head.appendChild(toolbarStyles);

      document.body.appendChild(toolbarContainer);

      // Basic toolbar configuration
      const stagewiseConfig = {
        plugins: []
      };

      // Create a separate React root for the toolbar
      const toolbarRoot = createRoot(toolbarContainer);
      toolbarRoot.render(<StagewiseToolbar config={stagewiseConfig} />);
    } catch (error) {
      console.warn("Failed to initialize stagewise toolbar:", error);
    }
  };

  initStagewise();
}
