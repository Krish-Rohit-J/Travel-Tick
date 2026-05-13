import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Trip {
  id: number;
  city: string;
  date: string;
  status: string;
  image: string;
}

interface User {
  name: string;
  points: number;
}

interface AppContextType {
  user: User | null;
  bookedTrips: Trip[];
  login: () => void;
  logout: () => void;
  bookTrip: (trip: Trip) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [bookedTrips, setBookedTrips] = useState<Trip[]>([
    { id: 1, city: "Zermatt", date: "Dec 12, 2026", status: "Confirmed", image: "/images/switzerland.png" },
    { id: 2, city: "Ubud", date: "Mar 05, 2027", status: "Pending", image: "/images/bali.png" },
  ]);

  const login = () => {
    setUser({ name: "Alex Johnson", points: 2450 });
  };

  const logout = () => {
    setUser(null);
  };

  const bookTrip = (trip: Trip) => {
    setBookedTrips((prev) => [...prev, trip]);
  };

  return (
    <AppContext.Provider value={{ user, bookedTrips, login, logout, bookTrip }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
