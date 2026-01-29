// AppContext.tsx
import React from 'react';

interface AppContextType {
  qrCode: string | undefined;
  setQRCode: (qrCode: string) => void;
  // You can add more state variables and methods here
}

const AppContext = React.createContext<AppContextType | undefined>(undefined);

export default AppContext;
