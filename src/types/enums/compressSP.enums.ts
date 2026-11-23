export const CompressSPPriority = {
  one: 1,
  two: 2,
  three: 3
} as const

export type CompressSPPriorityType =
  (typeof CompressSPPriority)[keyof typeof CompressSPPriority]
