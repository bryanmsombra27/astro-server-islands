import { defineAction } from "astro:actions";
import { z } from "astro/zod";

export const getAvailabilityById = defineAction({
  input: z.string(),
  handler: async (placeId) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const isAvailability = !!(Math.random() > 0.5);
    const spotsAvailable = +Math.floor(Math.random() * 10) + 1;
    let message = " No hay espacios disponibles";

    if (isAvailability) {
      message =
        spotsAvailable > 1
          ? `${spotsAvailable} espacios disponibles`
          : "1 espacio disponible";
    }

    return { id: placeId, isAvailability, spotsAvailable, message };
  },
});
