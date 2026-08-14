import { createContext, useContext, useState } from "react";

const CameraContext = createContext();

export function CameraProvider({ children }) {
  const [focusTarget, setFocusTarget] = useState(null);

  return (
    <CameraContext.Provider
      value={{
        focusTarget,
        setFocusTarget,
      }}
    >
      {children}
    </CameraContext.Provider>
  );
}

export function useCamera() {
  return useContext(CameraContext);
}