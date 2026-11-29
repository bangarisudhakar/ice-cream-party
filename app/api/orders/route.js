
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Ice Cream Party Orders API is working!",
    status: "success",
  });
}

export async function POST(request) {
  try {
    const order = await request.json();

    if (!order || typeof order !== "object" || Array.isArray(order) ||
        Object.keys(order).length === 0) {
      return NextResponse.json(
        { message: "Invalid order data" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        message: "Order received successfully!",
        orderId: crypto.randomUUID(),
        order,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: "Unable to process order" },
      { status: 400 }
    );
  }
}
