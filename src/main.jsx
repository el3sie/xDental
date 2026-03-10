import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { AuthContextProvider } from './components/AuthContext';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';
import theme from './components/theme';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthContextProvider>
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </AuthContextProvider>
  </StrictMode>
);
