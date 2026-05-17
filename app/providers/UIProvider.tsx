'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { App, Spin, message as antMessage } from 'antd';

interface UIContextType {
  showSuccess: (message: string) => void;
  showError: (message: string) => void;
  showInfo: (message: string) => void;
  showWarning: (message: string) => void;
  showLoading: () => void;
  hideLoading: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(false);

  const showSuccess = (msg: string) => antMessage.success(msg);
  const showError = (msg: string) => antMessage.error(msg);
  const showInfo = (msg: string) => antMessage.info(msg);
  const showWarning = (msg: string) => antMessage.warning(msg);
  
  const showLoading = () => setLoading(true);
  const hideLoading = () => setLoading(false);

  return (
    <UIContext.Provider
      value={{
        showSuccess,
        showError,
        showInfo,
        showWarning,
        showLoading,
        hideLoading,
      }}
    >
      <App>
        {children}
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Spin size="large" />
          </div>
        )}
      </App>
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI must be used within UIProvider');
  }
  return context;
}
