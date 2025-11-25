import { create } from "zustand";

export const useAppStore = create((set) => ({

    //list of routes
    routes: [{}],
    setRoutes: (val) => set({ routes: val }),

    //set view on home page
    view: "destination",
    setView: (val) => set({view: val}),
}));
