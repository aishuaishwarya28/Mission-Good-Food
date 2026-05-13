import { productSchema } from "./schema.js"

// Sample data for food brand with member pricing
const sampleProducts = [
 {
    id: "1",
    name: "Wheat Roti",
    description: "Soft and fresh wheat rotis made with premium quality flour. Perfect for daily meals.",
    price: 45,
    memberPrice: 40,
    originalPrice: 50,
    category: "rotis",
    image: "https://cdn.shopify.com/s/files/1/0033/9306/0909/products/chapati_1400x.jpg?v=1629163717",
    stock: 50,
    weight: "500g",
    ingredients: ["Wheat Flour", "Water", "Salt", "Oil"],
    nutritionalInfo: { calories: 80, protein: 3, carbs: 15, fat: 1 },
    featured: true,
    rating: 4.5,
    reviews: 128,
  },
  {
    id: "2",
    name: "Multigrain Roti",
    description: "Healthy multigrain rotis packed with nutrients from various grains and seeds.",
    price: 65,
    memberPrice: 58,
    originalPrice: 70,
    category: "rotis",
    image: "https://images.indianexpress.com/2023/09/multigrain-roti_1200_freepik.jpg?w=414",
    stock: 30,
    weight: "400g",
    ingredients: ["Wheat Flour", "Jowar", "Bajra", "Oats", "Seeds"],
    nutritionalInfo: { calories: 95, protein: 4, carbs: 18, fat: 2 },
    featured: true,
    rating: 4.7,
    reviews: 89,
  },
  {
    id: "3",
    name: "Wheat Flour (5kg)",
    description: "High-quality wheat flour perfect for making rotis, bread, and other baked goods.",
    price: 280,
    memberPrice: 250,
    originalPrice: 300,
    category: "flours",
    image: "https://media.istockphoto.com/id/172876049/photo/whole-wheat-flour.jpg?s=612x612&w=0&k=20&c=bK48VqkF49oReBRhDoGfMORGapX2iWosEeImG_SXA8Q=",
    stock: 25,
    weight: "5kg",
    ingredients: ["100% Wheat"],
    nutritionalInfo: { calories: 364, protein: 12, carbs: 72, fat: 1.5 },
    featured: false,
    rating: 4.3,
    reviews: 156,
  },
  {
    id: "4",
    name: "Jowar Flour (1kg)",
    description: "Gluten-free jowar flour, rich in fiber and perfect for healthy rotis.",
    price: 120,
    memberPrice: 108,
    category: "flours",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbgdou0XJ-oNZOtOND-k4Iq7q6VQj9ZPhmlw&s",
    stock: 40,
    weight: "1kg",
    ingredients: ["100% Jowar"],
    nutritionalInfo: { calories: 349, protein: 10, carbs: 70, fat: 3.3 },
    featured: false,
    rating: 4.2,
    reviews: 67,
  },
  {
    id: "5",
    name: "Bajra Roti (Pack of 6)",
    description: "Traditional bajra rotis, rich in iron and perfect for winter meals.",
    price: 55,
    memberPrice: 50,
    category: "rotis",
    image: "https://www.foodyshoody.com/wp-content/uploads/2023/02/bajra-roti-recipe.webp",
    stock: 20,
    weight: "300g",
    ingredients: ["Bajra Flour", "Water", "Salt"],
    nutritionalInfo: { calories: 97, protein: 4, carbs: 19, fat: 1.5 },
    featured: false,
    rating: 4.4,
    reviews: 45,
  },
  {
    id: "6",
    name: "Organic Whole Wheat Flour (2kg)",
    description: "Certified organic whole wheat flour, stone ground for maximum nutrition.",
    price: 180,
    memberPrice: 162,
    originalPrice: 200,
    category: "flours",
    image: "https://tiimg.tistatic.com/fp/1/007/748/100-vegan-organic-certified-whole-atta-wheat-flour--070.jpg",
    stock: 35,
    weight: "2kg",
    ingredients: ["100% Organic Wheat"],
    nutritionalInfo: { calories: 340, protein: 13, carbs: 68, fat: 2.5 },
    featured: true,
    rating: 4.6,
    reviews: 92,
  },
]

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const featured = searchParams.get("featured")

    let filteredProducts = sampleProducts

    if (category) {
      filteredProducts = filteredProducts.filter((product) => product.category === category)
    }

    if (featured === "true") {
      filteredProducts = filteredProducts.filter((product) => product.featured)
    }

    return Response.json({
      success: true,
      data: filteredProducts,
      total: filteredProducts.length,
    })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const body = await request.json()

    // Validate against schema
    for (const [key, rules] of Object.entries(productSchema)) {
      if (rules.required && !body[key]) {
        return Response.json(
          {
            success: false,
            error: `${key} is required`,
          },
          { status: 400 },
        )
      }
    }

    const newProduct = {
      id: Date.now().toString(),
      ...body,
      createdAt: new Date().toISOString(),
    }

    // In a real app, save to database
    sampleProducts.push(newProduct)

    return Response.json({ success: true, data: newProduct })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
