// src/services/electionService.ts
import api from "./api";

export const electionService = {
  createElection: async (data: any) => {
    return api.post("/elections", data);
  },
};
