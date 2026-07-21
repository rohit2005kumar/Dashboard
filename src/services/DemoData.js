export const recentActivities = [
  {
    time: "10:15 AM",
    title: "Invoice Generated",
    description: "Invoice INV-2026-1001 generated for ORD1001."
  },
  {
    time: "09:48 AM",
    title: "Payment Received",
    description: "Order ORD1005 marked as Paid."
  },
  {
    time: "09:12 AM",
    title: "GST Report Exported",
    description: "GST report exported for July 2026."
  },
  {
    time: "Yesterday",
    title: "New Order",
    description: "Website order ORD1008 received."
  },
  {
    time: "Yesterday",
    title: "Invoice Downloaded",
    description: "Invoice INV-2026-0998 downloaded."
  }
];
export const dashboardSummary = {
  totalOrders: 1256,
  totalSales: 1875600,
  gstCollected: 126450,
  pendingInvoices: 23,
  cancelledOrders: 18,
  websiteOrders: 820,
  salesTeamOrders: 436,
  averageOrderValue: 1493,
  totalCustomers: 864
};
export const recentOrders = [
  {
    id: "ORD1001",
    customer: "Rahul Sharma",
    date: "15 Jul 2026",
    status: "Delivered",
    source: "Website",
    subtotal: 1350,
    gst: 243,
    total: 1593
  },
  {
    id: "ORD1002",
    customer: "Priya Verma",
    date: "15 Jul 2026",
    status: "Pending",
    source: "Sales Team",
    subtotal: 2400,
    gst: 432,
    total: 2832
  },
  {
    id: "ORD1003",
    customer: "Amit Kumar",
    date: "14 Jul 2026",
    status: "Delivered",
    source: "Website",
    subtotal: 980,
    gst: 176.4,
    total: 1156.4
  },
  {
    id: "ORD1004",
    customer: "Sneha Gupta",
    date: "14 Jul 2026",
    status: "Cancelled",
    source: "Website",
    subtotal: 1750,
    gst: 315,
    total: 2065
  },
  {
    id: "ORD1005",
    customer: "Vikas Singh",
    date: "13 Jul 2026",
    status: "Paid",
    source: "Sales Team",
    subtotal: 3200,
    gst: 576,
    total: 3776
  },
  {
    id: "ORD1006",
    customer: "Anjali Mishra",
    date: "13 Jul 2026",
    status: "Delivered",
    source: "Website",
    subtotal: 540,
    gst: 97.2,
    total: 637.2
  },
  {
    id: "ORD1007",
    customer: "Rohan Gupta",
    date: "12 Jul 2026",
    status: "Delivered",
    source: "Website",
    subtotal: 4500,
    gst: 810,
    total: 5310
  },
  {
    id: "ORD1008",
    customer: "Karan Singh",
    date: "12 Jul 2026",
    status: "Pending",
    source: "Sales Team",
    subtotal: 950,
    gst: 171,
    total: 1121
  }
];
export const salesTrend = [
  { month: "Jan", sales: 950000 },
  { month: "Feb", sales: 1080000 },
  { month: "Mar", sales: 1220000 },
  { month: "Apr", sales: 1380000 },
  { month: "May", sales: 1520000 },
  { month: "Jun", sales: 1690000 },
  { month: "Jul", sales: 1875600 }
];
export const gstTrend = [
  { month: "Jan", gst: 72000 },
  { month: "Feb", gst: 81200 },
  { month: "Mar", gst: 90500 },
  { month: "Apr", gst: 98400 },
  { month: "May", gst: 109800 },
  { month: "Jun", gst: 118600 },
  { month: "Jul", gst: 126450 }
];
export const salesSource = [
  {
    name: "Website",
    value: 820,
    revenue: 1245000
  },
  {
    name: "Sales Team",
    value: 436,
    revenue: 630600
  }
];
export const orderStatus = [
  {
    status: "Delivered",
    count: 920
  },
  {
    status: "Pending",
    count: 115
  },
  {
    status: "Paid",
    count: 203
  },
  {
    status: "Cancelled",
    count: 18
  }
];
export const gstSummary = {
  gstCollected: 126450,
  cgst: 63225,
  sgst: 63225,
  igst: 0
};
export const gstRateWise = [
  {
    rate: "5%",
    taxableAmount: 45000,
    gstAmount: 2250
  },
  {
    rate: "12%",
    taxableAmount: 85000,
    gstAmount: 10200
  },
  {
    rate: "18%",
    taxableAmount: 520000,
    gstAmount: 93600
  },
  {
    rate: "28%",
    taxableAmount: 73000,
    gstAmount: 20440
  }
];
export const topProducts = [
  {
    product: "Ashwagandha Capsules",
    sold: 520,
    revenue: 468000
  },
  {
    product: "Triphala Powder",
    sold: 410,
    revenue: 246000
  },
  {
    product: "Neem Tablets",
    sold: 325,
    revenue: 178000
  },
  {
    product: "Giloy Juice",
    sold: 280,
    revenue: 154000
  },
  {
    product: "Amla Juice",
    sold: 220,
    revenue: 132000
  }
];
export const dashboardKPIs = [
  {
    title: "Total Orders",
    value: 1256,
    change: "+12.5%",
    trend: "up"
  },
  {
    title: "Total Sales",
    value: "₹18,75,600",
    change: "+15.8%",
    trend: "up"
  },
  {
    title: "GST Collected",
    value: "₹1,26,450",
    change: "+10.3%",
    trend: "up"
  },
  {
    title: "Pending Invoices",
    value: 23,
    change: "-8%",
    trend: "down"
  }
];