import { createContext, useContext, useReducer } from 'react';

const AppContext = createContext(null);

function loadDeviceConfig() {
  try {
    const raw = localStorage.getItem('deviceConfig');
    return raw ? JSON.parse(raw) : { unit: null, outlet: null };
  } catch {
    return { unit: null, outlet: null };
  }
}

const initialState = {
  photos: [],               // matched photos from API
  selectedPhotos: [],       // photos picked for download
  deviceConfig: loadDeviceConfig(), // persisted unit + outlet selection
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PHOTOS':
      // New scan = new customer: never carry over the previous selection.
      return { ...state, photos: action.payload, selectedPhotos: [] };
    case 'TOGGLE_PHOTO': {
      const exists = state.selectedPhotos.some((p) => p.id === action.payload.id);
      return {
        ...state,
        selectedPhotos: exists
          ? state.selectedPhotos.filter((p) => p.id !== action.payload.id)
          : [...state.selectedPhotos, action.payload],
      };
    }
    case 'SET_DEVICE_CONFIG': {
      localStorage.setItem('deviceConfig', JSON.stringify(action.payload));
      return { ...state, deviceConfig: action.payload };
    }
    case 'RESET':
      return { ...initialState, deviceConfig: state.deviceConfig };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
