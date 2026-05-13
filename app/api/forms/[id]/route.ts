
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import type { FormField } from "@/lib/forms-context"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
      const query = params.id

    const forms = await prisma.form.findMany({
      where: {
        OR: [
          { id: query },       // match UUID
          { title: query },    // match title
        ],
      },
    })

    if (!forms || forms.length === 0) {
      return NextResponse.json({ error: "Form not found" }, { status: 404 })
    }

    // Return all matching forms
    const formattedForms = forms.map((form) => ({
      id: form.id,
      title: form.title,
      description: form.description,
      fields: JSON.parse(form.fields),
      isActive: form.isActive,
      createdAt: form.createdAt.toISOString(),
      updatedAt: form.updatedAt.toISOString(),
    }))

    return NextResponse.json(formattedForms)
  } catch (error) {
    console.error("[v0] Error fetching form:", error)
    return NextResponse.json({ error: "Failed to fetch form" }, { status: 500 })
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { title, description, fields, isActive } = body

    const updateData: any = {}
    if (title !== undefined) updateData.title = title
    if (description !== undefined) updateData.description = description
    if (fields !== undefined) updateData.fields = JSON.stringify(fields)
    if (isActive !== undefined) updateData.isActive = isActive

    const form = await prisma.form.update({
      where: { id: params.id },
      data: updateData,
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
    console.error("[v0] Error updating form:", error)
    return NextResponse.json({ error: "Failed to update form" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.form.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting form:", error)
    return NextResponse.json({ error: "Failed to delete form" }, { status: 500 })
  }
}
