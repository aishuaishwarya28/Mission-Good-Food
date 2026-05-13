
import { NextRequest, NextResponse } from "next/server"
import { typesenseClient, COLLECTION_NAME } from "@/lib/typesense"

// GET - Fetch a single record
export async function GET(request, { params }) {
  try {
    const { id } = await params
    const document = await typesenseClient.collections(COLLECTION_NAME).documents(id).retrieve()

    return NextResponse.json({ record: document })
  } catch (error) {
    console.error("[v0] Error fetching record:", error)
    return NextResponse.json({ error: "Failed to fetch record" }, { status: 500 })
  }
}

// PATCH - Update a record
export async function PATCH(request, { params }) {
  try {
    const { id } = await params
    const body = await request.json()

    const result = await typesenseClient.collections(COLLECTION_NAME).documents(id).update(body)

    return NextResponse.json({ record: result })
  } catch (error) {
    console.error("[v0] Error updating record:", error)
    return NextResponse.json({ error: "Failed to update record" }, { status: 500 })
  }
}

// DELETE - Delete a record
export async function DELETE(request, { params }) {
  try {
    const { id } = await params
    await typesenseClient.collections(COLLECTION_NAME).documents(id).delete()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting record:", error)
    return NextResponse.json({ error: "Failed to delete record" }, { status: 500 })
  }
}
