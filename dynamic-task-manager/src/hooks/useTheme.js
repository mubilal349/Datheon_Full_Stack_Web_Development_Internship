import { useEffect, useState } from "react";

const THEME_STORAGE_KEY = "taskflow-theme";

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }
  } catch (error) {
    console.error("Unable to read theme preference:", error);
  }

  return "light";
}

export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  // Apply theme globally and persist preference
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    document.documentElement.style.colorScheme = theme;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error("Unable to save theme preference:", error);
    }
  }, [theme]);

  // Toggle between dark and light
  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  const isDark = theme === "dark";

  return {
    theme,
    isDark,
    toggleTheme,
  };
}
