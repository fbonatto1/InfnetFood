import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);

const colors = {
  background: darkMode ? "#111827" : "#F8FAFC",
  card: darkMode ? "#1F2937" : "#FFFFFF",
  text: darkMode ? "#FFFFFF" : "#190A07",
  subtext: darkMode ? "#CBD5E1" : "#6B7280",
  primary: "#A40106",
  primaryDark: "#8B0205",
  accent: "#F36F01",
  yellow: "#FEC614",
  input: darkMode ? "#374151" : "#F7F7F7",
  border: darkMode ? "#4B5563" : "#E5E7EB",
  button: darkMode ? "#F36F01" : "#A40106",
  buttonText: "#FFFFFF",
};

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}