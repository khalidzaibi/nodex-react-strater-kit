import type { ThemeConfig } from 'antd';
import { theme as antdTheme } from 'antd';

export const darkTheme: ThemeConfig = {
  algorithm: antdTheme.darkAlgorithm,
  token: {
    colorPrimary: '#E62F36',   // Strong red
    colorBgBase: '#141414',
    colorTextBase: '#ffffff',
    borderRadius: 0,
    fontSize: 14,
  },
  components: {
    Layout: {
      headerBg: '#1f1f1f',
      siderBg: '#1f1f1f',
      bodyBg: '#141414',
    },
    Menu: {
      itemSelectedBg: '#EE733E',  // Orange highlight
      itemSelectedColor: '#ffffff',
      itemBg: '#1f1f1f',
    },
    Breadcrumb: {
      colorText: '#d9d9d9',
    },
  },
};

export const lightTheme: ThemeConfig = {
  algorithm: antdTheme.defaultAlgorithm,
  token: {
    colorPrimary: '#E62F36',   // Red as primary
    colorBgBase: '#ffffff',
    colorTextBase: '#000000',
    borderRadius: 0,
    fontSize: 14,
  },
  components: {
    Layout: {
      headerBg: '#ffffff',
      siderBg: '#ffffff',
      bodyBg: '#f5f5f5',
    },
    Menu: {
      itemSelectedBg: '#EE733E',   // Orange for selection
      itemSelectedColor: '#ffffff',
    },
  },
};


