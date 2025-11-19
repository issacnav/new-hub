export const variants = ["quiz", "blog", "flash-card", "rehab-protocol"] as const

export type Variant = typeof variants[number]