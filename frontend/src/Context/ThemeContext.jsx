import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {

  const saved = JSON.parse(localStorage.getItem("uiSettings")) || {};

  const [theme, setTheme] = useState(saved.theme || "light");
  const [fontSize, setFontSize] = useState(saved.fontSize || "medium");

  useEffect(() => {
    document.body.className = `${theme} font-${fontSize}`;

    localStorage.setItem("uiSettings",
      JSON.stringify({ theme, fontSize })
    );
  }, [theme, fontSize]);

  return (
    <ThemeContext.Provider value={{
      theme,
      setTheme,
      fontSize,
      setFontSize
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);