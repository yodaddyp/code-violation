interface LineItem {
  price: number;
}

declare const lineItems: LineItem[];
declare function total(sum: number, item: LineItem): number;
declare function sumOf(field: keyof LineItem): (sum: number, item: LineItem) => number;
declare function lookupById(lookup: Record<string, LineItem>, item: LineItem): Record<string, LineItem>;

export const sum = lineItems.reduce(total, 0);
export const sumByFactory = lineItems.reduce(sumOf('price'), 0);
export const lookup = lineItems.reduceRight(lookupById, {});
