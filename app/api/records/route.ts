
// import { type NextRequest, NextResponse } from "next/server"
// import { typesenseClient, COLLECTION_NAME, type ProductDocument } from "@/lib/typesense"

// // GET - Fetch all records
// export async function GET() {
//   try {
//     const searchResults = await typesenseClient.collections(COLLECTION_NAME).documents().search({
//       q: "*",
//       query_by: "name",
//       per_page: 250,
//     })

//     return NextResponse.json({
//       records: searchResults.hits?.map((hit) => hit.document) || [],
//     })
//   } catch (error) {
//     console.error("[v0] Error fetching records:", error)
//     return NextResponse.json({ error: "Failed to fetch records" }, { status: 500 })
//   }
// }

// // POST - Create a new record
// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json()





// const document: ProductDocument = {
//       id: Date.now().toString(),
//       name: body.name,
//       description: body.description,
//       price: Number.parseFloat(body.price),
//       category: body.category,
//       created_at: Date.now(),
//     }

//     const result = await typesenseClient.collections(COLLECTION_NAME).documents().create(document)

//     return NextResponse.json({ record: result })
//   } catch (error) {
//     console.error("[v0] Error creating record:", error)
//     return NextResponse.json({ error: "Failed to create record" }, { status: 500 })
//   }
// }


import { type NextRequest, NextResponse } from "next/server";
import { typesenseClient, COLLECTION_NAME, type GatedCommunityDocument } from "@/lib/typesense";

// GET - Fetch all records
export async function GET() {
  try {
    const searchResults = await typesenseClient.collections(COLLECTION_NAME).documents().search({
      q: "*",
      query_by: "name,area,pincode", // Search across all schema fields
      per_page: 250,
    });

    return NextResponse.json({
      records: searchResults.hits?.map((hit) => hit.document) || [],
    });
  } catch (error: any) {
    console.error("[v0] Error fetching records:", {
      message: error.message,
      httpStatus: error.httpStatus,
      details: error.httpBody?.message || error.message,
    });
    return NextResponse.json({ error: "Failed to fetch records", details: error.message }, { status: error.httpStatus || 500 });
  }
}

// POST - Create a new record
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
   

    // Validate required fields
    if (!body.name || !body.area || !body.pincode) {
      return NextResponse.json(
        { error: "Missing required fields: name, area, pincode" },
        { status: 400 }
      );
    }

    const document: GatedCommunityDocument = {
      id: Date.now().toString(), // Or use body.id if provided
      name: body.name,
      area: body.area,
      pincode: body.pincode,
    };

   

    const result = await typesenseClient.collections(COLLECTION_NAME).documents().create(document);
   

    return NextResponse.json({ record: result });
  } catch (error: any) {
    console.error("[v0] Error creating record:", {
      message: error.message,
      httpStatus: error.httpStatus,
      details: error.httpBody?.message || error.message,
    });
    return NextResponse.json(
      { error: "Failed to create record", details: error.message },
      { status: error.httpStatus || 500 }
    );
  }
}