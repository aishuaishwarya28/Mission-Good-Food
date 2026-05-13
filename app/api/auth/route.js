// Sample users data
const sampleUsers = [
  {
    id: "1",
    phone: "9876543210",
    name: "John Doe",
    email: "john@example.com",
    addresses: [
      {
        id: "1",
        type: "home",
        address: "123 Main St, City, State 12345",
        isDefault: true,
      },
    ],
    orders: [],
  },
]

export async function POST(request) {
  try {
    const { phone, otp } = await request.json()

    if (!phone) {
      return Response.json(
        {
          success: false,
          error: "Phone number is required",
        },
        { status: 400 },
      )
    }

    // Dummy OTP verification (in real app, verify with SMS service)
    if (otp && otp !== "1234") {
      return Response.json(
        {
          success: false,
          error: "Invalid OTP",
        },
        { status: 400 },
      )
    }

    // Find or create user
    let user = sampleUsers.find((u) => u.phone === phone)

    if (!user && otp) {
      user = {
        id: Date.now().toString(),
        phone,
        name: "",
        email: "",
        addresses: [],
        orders: [],
      }
      sampleUsers.push(user)
    }

    if (otp) {
      return Response.json({
        success: true,
        data: { user, token: "dummy-jwt-token" },
        message: "Login successful",
      })
    } else {
      // Send OTP (dummy response)
      return Response.json({
        success: true,
        message: "OTP sent successfully",
      })
    }
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
