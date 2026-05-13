import { NextRequest, NextResponse } from "next/server";
import redisClient from "@/lib/redis";
import jwt from "jsonwebtoken";
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// JWT secret
const secretKey = "commerce_secret";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { phone, otp } = body;

    if (!otp || !phone) {
      return NextResponse.json(
        { error: "otp and phone are required" },
        { status: 400 }
      );
    }

    // Fetch OTP data from Redis
    const redisRawData = await redisClient.hGet("commerce", phone);

    if (!redisRawData) {
      return NextResponse.json(
        { error: "Data not found in Redis" },
        { status: 400 }
      );
    }

    const parsedData =
      typeof redisRawData === "string" ? JSON.parse(redisRawData) : redisRawData;

    const storedOtp = parsedData.otp;
    const storedDateTime = new Date(parsedData.dateTime);
    const currentTime = new Date();

    // Expiry check (10 minutes)
    if (currentTime.getTime() - storedDateTime.getTime() > 10 * 60 * 1000) {
      return NextResponse.json({ error: "OTP expired" }, { status: 400 });
    }

    // Compare OTP
    if (parseInt(storedOtp) !== parseInt(otp)) {
      return NextResponse.json(
        { error: "Invalid OTP Entered" },
        { status: 400 }
      );
    }

    let user = await prisma.user.findUnique({ where: { phone } });
    if (!user) {
      user = await prisma.user.create({ data: { phone } });
    }

    const token = jwt.sign({ userId: user.id, phone: user.phone }, secretKey, {
      expiresIn: "365d",
    });

    return NextResponse.json({
      success: true,
      message: "OTP verified successfully",
      data: { user, token },
    });

  } catch (error: any) {
    console.error("OTP Verification Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", message: error.message },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
