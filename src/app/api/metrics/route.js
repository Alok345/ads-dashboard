import { NextResponse } from 'next/server';

export async function GET() {
  const metrics = {
    stats: [
      {
        title: "Total Spend",
        value: "$12,456.89",
        change: "+14.5%",
        trend: "up",
        color: "from-emerald-400 to-teal-500",
        bg: "bg-emerald-500/10",
        text: "text-emerald-500",
      },
      {
        title: "Total Clicks",
        value: "45,231",
        change: "+8.2%",
        trend: "up",
        color: "from-blue-400 to-indigo-500",
        bg: "bg-blue-500/10",
        text: "text-blue-500",
      },
      {
        title: "Avg. CTR",
        value: "3.24%",
        change: "-1.1%",
        trend: "down",
        color: "from-pink-400 to-rose-500",
        bg: "bg-pink-500/10",
        text: "text-pink-500",
      },
      {
        title: "Cost Per Result",
        value: "$4.50",
        change: "-12.5%",
        trend: "up",
        color: "from-violet-400 to-purple-500",
        bg: "bg-violet-500/10",
        text: "text-violet-500",
      }
    ],
    chartData: [
      { name: "Jan", clicks: 4000, reach: 2400, spend: 2400 },
      { name: "Feb", clicks: 3000, reach: 1398, spend: 2210 },
      { name: "Mar", clicks: 2000, reach: 9800, spend: 2290 },
      { name: "Apr", clicks: 2780, reach: 3908, spend: 2000 },
      { name: "May", clicks: 1890, reach: 4800, spend: 2181 },
      { name: "Jun", clicks: 2390, reach: 3800, spend: 2500 },
      { name: "Jul", clicks: 3490, reach: 4300, spend: 2100 },
    ]
  };

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  return NextResponse.json(metrics);
}
