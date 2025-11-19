export type SPInput = {
    examDate: Date,
    perDay: string,
    easyAmount: string,
    mediumAmount: string,
    hardAmount: string,
    veryHardAmount: string,
    easyUnit: string,
    mediumUnit: string,
    hardUnit: string,
    veryHardUnit: string,
    hasFlashcards: string,
    hasMultipleChoice: string,
    hasWritten: string,
    hasBoolean: string,
    shuffleTerms: string,
    smartGrading: string,
    soundEffects: string,
    backgroundMusic: string,
}
export type SPOutput = {
    examDate: Date,
    perDay: number,
    easyAmount: number,
    mediumAmount: number,
    hardAmount: number,
    veryHardAmount: number,
    easyUnit: string,
    mediumUnit: string,
    hardUnit: string,
    veryHardUnit: string,
    hasFlashcards: boolean,
    hasMultipleChoice: boolean,
    hasWritten: boolean,
    hasBoolean: boolean,
    shuffleTerms: boolean,
    smartGrading: boolean,
    soundEffects: boolean,
    backgroundMusic: string
}

export const handleStringBoolean = (value: string): boolean => {
    return value === "on";
}

export const spSchemaSuccessToPrimitive = (data: SPInput): SPOutput => {
    return {
        examDate: data.examDate,
        perDay: parseInt(data.perDay),
        easyAmount: parseInt(data.easyAmount),
        mediumAmount: parseInt(data.mediumAmount),
        hardAmount: parseInt(data.hardAmount),
        veryHardAmount: parseInt(data.veryHardAmount),
        easyUnit: data.easyUnit,
        mediumUnit: data.mediumUnit,
        hardUnit: data.hardUnit,
        veryHardUnit: data.veryHardUnit,
        hasFlashcards: handleStringBoolean(data.hasFlashcards),
        hasMultipleChoice: handleStringBoolean(data.hasMultipleChoice),
        hasWritten: handleStringBoolean(data.hasWritten),
        hasBoolean: handleStringBoolean(data.hasBoolean),
        shuffleTerms: handleStringBoolean(data.shuffleTerms),
        smartGrading: handleStringBoolean(data.smartGrading),
        soundEffects: handleStringBoolean(data.soundEffects),
        backgroundMusic: data.backgroundMusic
    }

}