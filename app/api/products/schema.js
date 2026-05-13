export const productSchema = {
  id: { type: "string", required: true },
  name: { type: "string", required: true },
  description: { type: "string", required: true },
  price: { type: "number", required: true },
  memberPrice: { type: "number", required: false },
  originalPrice: { type: "number", required: false },
  category: { type: "string", required: true },
  image: { type: "string", required: true },
  stock: { type: "number", required: true },
  weight: { type: "string", required: false },
  ingredients: { type: "array", required: false },
  nutritionalInfo: { type: "object", required: false },
  featured: { type: "boolean", required: false },
  rating: { type: "number", required: false },
  reviews: { type: "number", required: false },
}

export const categorySchema = {
  id: { type: "string", required: true },
  name: { type: "string", required: true },
  description: { type: "string", required: false },
  image: { type: "string", required: false },
}

export const orderSchema = {
  id: { type: "string", required: true },
  userId: { type: "string", required: true },
  items: { type: "array", required: true },
  total: { type: "number", required: true },
  status: { type: "string", required: true },
  address: { type: "object", required: true },
  phone: { type: "string", required: true },
  createdAt: { type: "string", required: true },
  deliveryDate: { type: "string", required: false },
}

export const userSchema = {
  id: { type: "string", required: true },
  phone: { type: "string", required: true },
  name: { type: "string", required: false },
  email: { type: "string", required: false },
  addresses: { type: "array", required: false },
  orders: { type: "array", required: false },
  isMember: { type: "boolean", required: false },
  membershipType: { type: "string", required: false },
  memberSince: { type: "string", required: false },
}
