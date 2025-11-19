import { z } from "zod";

// export const examDateField = z
//     .date({
//         invalid_type_error: "Invalid Date",
//     })



export const answerWithUnits = ["term", "definition"] as const
const booleanUnits = ["on", "off"];
const backgroundMusicUnits = ["none"];

export const answerWithUnitField = z
    .string()
    .refine((unit) => {
        if (unit === "term" || unit === "definition") {
            return true;
        }
        return false;
    }, {
        message: "Invalid Time Unit (minutes, hours, days, weeks, months)",
    });

export const booleanField = z
    .string()
    .refine((unit) => booleanUnits.includes(unit), {
        message: "Invalid Boolean Unit (on/off)",
    });

export const answerWithField = answerWithUnitField
export const isStarredField = booleanField
export const isShuffledField = booleanField

export const userDeckUpdateSchema = z.object({
    id: z.string().optional(),
    answerWith: answerWithField,
    shuffle: isShuffledField,
    starred: isStarredField,
});
