import { z } from "zod";

// export const examDateField = z
//     .date({
//         invalid_type_error: "Invalid Date",
//     })



const possibleUnits = ["minutes", "hours", "days", "weeks", "months"];
const booleanUnits = ["on", "off"];
const backgroundMusicUnits = ["none"];

export const timeUnitField = z
    .string()
    .refine((unit) => possibleUnits.includes(unit), {
        message: "Invalid Time Unit (minutes, hours, days, weeks, months)",
    });

export const numberField = z
    .string()
    .refine((unit) => {
        return !isNaN(parseFloat(unit));
    }, {
        message: "Invalid Number",
    });
export const booleanField = z
    .string()
    .refine((unit) => booleanUnits.includes(unit), {
        message: "Invalid Boolean Unit (on/off)",
    });

export const backgroundMusicField = z
    .string()
    .refine((unit) => backgroundMusicUnits.includes(unit), {
        message: "Invalid Background Music Unit (none)",
    });

export const examDateField = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .transform((dateString) => {
        const date = new Date(dateString);
        return date;
    })
    .refine((date) => {
        return date instanceof Date && !isNaN(date.getTime());
    }, {
        message: "Invalid Date",
    });

export const perDayField = numberField
export const easyTimeAmountField = numberField
export const mediumTimeAmountField = numberField
export const hardTimeAmountField = numberField
export const vHardTimeAmountField = numberField
export const easyTimeUnitField = timeUnitField;
export const mediumTimeUnitField = timeUnitField;
export const hardTimeUnitField = timeUnitField;
export const vHardTimeUnitField = timeUnitField;
export const hasFlashcardsField = booleanField
export const hasMultipleChoiceField = booleanField
export const hasWrittenField = booleanField
export const hasBooleanField = booleanField
export const shuffleTermsField = booleanField
export const smartGradingField = booleanField
export const soundEffectsField = booleanField

export const newSpacedRepetitionSchema = z.object({
    examDate: examDateField,
    perDay: perDayField,
    easyAmount: easyTimeAmountField,
    mediumAmount: mediumTimeAmountField,
    hardAmount: hardTimeAmountField,
    veryHardAmount: vHardTimeAmountField,
    easyUnit: easyTimeUnitField,
    mediumUnit: mediumTimeUnitField,
    hardUnit: hardTimeUnitField,
    veryHardUnit: vHardTimeUnitField,
    hasFlashcards: hasFlashcardsField,
    hasMultipleChoice: hasMultipleChoiceField,
    hasWritten: hasWrittenField,
    hasBoolean: hasBooleanField,
    shuffleTerms: shuffleTermsField,
    smartGrading: smartGradingField,
    soundEffects: soundEffectsField,
    backgroundMusic: backgroundMusicField,
    slug: z.string(),
});
