export interface MonthlyPoint {
  month: string;
  revenue: number;
  orders: number;
  visitors: number;
}

/* Illustrative admin analytics dataset. Clearly labelled as demo data in the UI;
   real orders from this browser are shown separately. */
export const monthlySales: MonthlyPoint[] = [
  { month: 'Jan', revenue: 182000, orders: 31, visitors: 1820 },
  { month: 'Feb', revenue: 164000, orders: 28, visitors: 1640 },
  { month: 'Mar', revenue: 231000, orders: 39, visitors: 2210 },
  { month: 'Apr', revenue: 208000, orders: 35, visitors: 2090 },
  { month: 'May', revenue: 267000, orders: 44, visitors: 2480 },
  { month: 'Jun', revenue: 241000, orders: 40, visitors: 2320 },
  { month: 'Jul', revenue: 288000, orders: 47, visitors: 2610 },
  { month: 'Aug', revenue: 312000, orders: 51, visitors: 2790 },
  { month: 'Sep', revenue: 276000, orders: 45, visitors: 2540 },
  { month: 'Oct', revenue: 329000, orders: 54, visitors: 2900 },
  { month: 'Nov', revenue: 358000, orders: 58, visitors: 3120 },
  { month: 'Dec', revenue: 391000, orders: 63, visitors: 3340 },
];

export const trafficSplit = [
  { source: 'Organic search', value: 42 },
  { source: 'Direct', value: 27 },
  { source: 'Social', value: 18 },
  { source: 'Referral', value: 13 },
];
