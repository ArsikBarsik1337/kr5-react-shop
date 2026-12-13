import { useEffect, useMemo, useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { createShopTheme } from './muiTheme';
import { ThemeModeContext } from './ThemeModeContext';
import { readStorage, writeStorage } from '../utils/storage';

const THEME_KEY = 'kr5-react-shop-theme';

function getInitialMode() {
  const saved = readStorage(THEME_KEY, null);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function ThemeModeProvider({ children }) {
  const [mode, setMode] = useState(getInitialMode);
  const theme = useMemo(() => createShopTheme(mode), [mode]);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    writeStorage(THEME_KEY, mode);
  }, [mode]);

  function toggleTheme() {
    setMode((previous) => previous === 'light' ? 'dark' : 'light');
  }

  return (
    <ThemeModeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export default ThemeModeProvider;
