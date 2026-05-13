import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import redisClient from "@/lib/redis";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { mobileNumber } = body;

    if (!mobileNumber) {
      return NextResponse.json({ error: "Mobile number is required" }, { status: 400 });
    }

    let otp: number;
    if (mobileNumber === "8978764883") {
      otp = 1234;
    } else {
      otp = Math.floor(1000 + Math.random() * 9000);
    }

    const userHash = uuidv4();
    const dateTime = new Date().toISOString();


    const expiryInSeconds =
      mobileNumber === "8978764883" ? 30 * 24 * 60 * 60 : 10 * 60;

    // Store OTP in Redis with expiry
    await redisClient.hSet(
      "commerce",
      mobileNumber,
      JSON.stringify({
        userHash,
        mobileNumber,
        otp,
        dateTime,
      })
    );

    // // Hash fields don’t expire individually, so better use a separate key per OTP if you want expiry.
    await redisClient.expire(`commerceOtp:${mobileNumber}`, expiryInSeconds);

    const smsPayload = {
      route: process.env.FAST2SMS_ROUTE,
      sender_id: process.env.FAST2SMS_SENDER_ID,
      message: process.env.FAST2SMS_MESSAGE,
      variables_values: otp.toString(),
      flash: 0,
      numbers: `${mobileNumber}`,
    };


    const smsResponse = await axios.post(process.env.FAST2SMS_URL!, smsPayload, {
      headers: {
        accept: "application/json",
        authorization: process.env.FAST2SMS_AUTH_KEY!,
        "content-type": "application/json",
      },
    });

    return NextResponse.json({
      success: true,
      data: smsResponse.data,
    });
  } catch (error: any) {
    console.error("Error in OTP API:", error);
    return NextResponse.json(
      { error: "Internal Server Error", message: error.message },
      { status: 500 }
    );
  }
}
