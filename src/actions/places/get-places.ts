import { defineAction } from "astro:actions";
import { z } from "astro/zod";
import prisma from "../../db";

export const getPlaces = defineAction({
  handler: async (_) => {
    return await getPlacesFromDb();
  },
});

export const getPlacesFromDb = async () => {
  try {
    const places = await prisma.place.findMany();

    return places;
  } catch (error) {
    throw new Error("No fue posible cargar los lugares");
  }
};
