import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ThemeContext } from './context/theme';
import AppRoutes from './components/AppRoutes';
import './App.css';

function App() {
  const [theme, setTheme] = useState('light');
  const { i18n } = useTranslation();
  const currentDir = i18n.language === 'ar' ? 'rtl' : 'ltr';

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div data-bs-theme={theme}>
        <div>  className="container_div " 
          dir={currentDir}
          key={i18n.language} 
          <AppRoutes />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;