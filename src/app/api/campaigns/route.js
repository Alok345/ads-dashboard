import { NextResponse } from 'next/server';

export async function GET() {
  const campaigns = [
    {
      id: "CAMP-7290",
      name: "Summer Sale 2026 - Retargeting",
      platform: "Meta",
      status: "Active",
      budget: "$5,000",
      spend: "$2,140.50",
      cpr: "$1.20",
      roas: "4.2x",
    },
    {
      id: "CAMP-7291",
      name: "New Product Launch - WhatsApp",
      platform: "WhatsApp",
      status: "Active",
      budget: "$2,500",
      spend: "$800.00",
      cpr: "$0.85",
      roas: "3.1x",
    },
    {
      id: "CAMP-7292",
      name: "Search Intent - Competitors",
      platform: "Google Ads",
      status: "Paused",
      budget: "$10,000",
      spend: "$10,000.00",
      cpr: "$4.50",
      roas: "1.8x",
    },
    {
      id: "CAMP-7293",
      name: "Brand Awareness Q3",
      platform: "Meta",
      status: "Completed",
      budget: "$15,000",
      spend: "$14,950.00",
      cpr: "$2.10",
      roas: "2.5x",
    },
  ];

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  return NextResponse.json(campaigns);
}
