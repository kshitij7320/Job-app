import { create } from "zustand";

export const useJobStore = create((set) => ({
  savedJobs: [],

  addJob: (job) =>
    set((state) => ({
      savedJobs: [...state.savedJobs, job],
    })),

  removeJob: (id) =>
    set((state) => ({
      savedJobs: state.savedJobs.filter((job) => job.id !== id),
    })),
}));