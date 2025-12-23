import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import authgear from "@authgear/web"

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

async function init() {
  try {
    await authgear.configure({
      endpoint: import.meta.env.VITE_PUBLIC_AUTHGEAR_END_POINT,
      clientID: import.meta.env.VITE_PUBLIC_AUTHGEAR_CLIENT_ID,
      sessionType: "refresh_token",
    });
  } finally {
    ReactDOM.createRoot(document.getElementById("root")!).render(
      <React.StrictMode>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <App />
        </LocalizationProvider>
      </React.StrictMode>,
    );
  }
}

init().catch((e) => {
  // Error handling
  console.error(e)
});