export type DateStringRecord<T> = T & {
    createdAt?: string;
    updatedAt?: string;
}

export type NestedDateStringRecord<T> = DateStringRecord<T> & {
    [key in keyof T]: NestedDateStringRecord<T[key]>
}

export type DateDateRecord<T> = T & {
    createdAt?: Date;
    updatedAt?: Date;
}

export type NestedDateDateRecord<T> = DateDateRecord<T> & {
    [key in keyof T]: NestedDateDateRecord<T[key]>
}


export const convertDatesToStrings = (data: any) => {
    return JSON.parse(JSON.stringify(data));
}

export type Post = NestedDateDateRecord<{
    id: string
    child: {
        name: string
    }
}>



// const parsedRecord = parseDates(stringifiedRecord);
// console.log(parsedRecord);
