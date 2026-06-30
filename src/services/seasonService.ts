import type { Season } from "../types/api";
import { api } from "./api";

export const seasonService = {
  async findAll() {
    const { data } = await api.get<Season[]>("/seasons");
    return data;
  },
};
