import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { email, items } = await req.json();

    if (!email || !items || items.length === 0) {
      return NextResponse.json(
        { message: "Invalid data" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("grocery-app");

    await db.collection("orders").insertOne({
      email,
      items,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { message: "Order saved" },
      { status: 201 }
    );
  } catch (error) {
    console.error("❌ API ERROR:", error);
    return NextResponse.json(
      { message: "Failed to save cart" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json([], { status: 200 });
    }

    const client = await clientPromise;
    const db = client.db("grocery-app");

    const orders = await db
      .collection("orders")
      .find({ email })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(orders);
  } catch (error) {
    console.error("❌ FETCH ERROR:", error);
    return NextResponse.json([], { status: 500 });
  }
}
