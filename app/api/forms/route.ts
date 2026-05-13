


import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import type { FormField } from "@/lib/forms-context"

export async function GET() {
  try {
    const forms = await prisma.form.findMany({
      orderBy: { createdAt: "desc" },
    })

    const formattedForms = forms.map((form) => ({
      id: form.id,
      title: form.title,
      description: form.description,
      fields: JSON.parse(form.fields) as FormField[],
      isActive: form.isActive,
      createdAt: form.createdAt.toISOString(),
      updatedAt: form.updatedAt.toISOString(),
    }))

    return NextResponse.json(formattedForms)
  } catch (error) {
    console.error("[v0] Error fetching forms:", error)
    return NextResponse.json({ error: "Failed to fetch forms" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, description, fields, isActive } = body

    const form = await prisma.form.create({
      data: {
        title,
        description,
        fields: JSON.stringify(fields),
        isActive: isActive ?? true,
      },
    })

    return NextResponse.json({
      id: form.id,
      title: form.title,
      description: form.description,
      fields: JSON.parse(form.fields) as FormField[],
      isActive: form.isActive,
      createdAt: form.createdAt.toISOString(),
      updatedAt: form.updatedAt.toISOString(),
    })
  } catch (error) {
    console.error("[v0] Error creating form:", error)
    return NextResponse.json({ error: "Failed to create form" }, { status: 500 })
  }
}
