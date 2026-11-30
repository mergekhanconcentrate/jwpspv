// free signals: https://194-242-56-10.sslip.io/m/gh
/** Join truthy class-name fragments into a single `className` string. */
export const join = (...values: Array<string | false | null | undefined>): string => values.filter(Boolean).join(" ");
