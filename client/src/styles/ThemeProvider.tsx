import { useState, ReactNode } from 'react';
import { ConfigProvider, theme as antdTheme, Button } from 'antd';
import { lightTheme, darkTheme } from './theme';

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  return (
    <ConfigProvider theme={isDark ? darkTheme : lightTheme}>
      {/* 🔹 Global drawer mask style */}
      <style>
        {`
          .ant-drawer-mask {
            backdrop-filter: blur(8px);
            background-color: rgba(0, 0, 0, 0.3);
          }
        `}
      </style>
      
      {/* Toggle Button (for testing, you can move to header) */}
      <Button
        onClick={() => setIsDark(!isDark)}
        style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000 }}
      >
        {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </Button>
      {children}
    </ConfigProvider>
  );
}
