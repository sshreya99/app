import { createContext, useContext } from 'react';

export const JourneyContext = createContext({});
export const useJourney = () => useContext(JourneyContext);
