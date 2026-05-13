
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const formId = searchParams.get("formId")

    const where = formId ? { formId } : {}

    const submissions = await prisma.submission.findMany({
      where,
      orderBy: { submittedAt: "desc" },
    })

    const formattedSubmissions = submissions.map((submission:any) => ({
      id: submission.id,
      formId: submission.formId,
      formTitle: submission.formTitle,
      data: JSON.parse(submission.data),
      submittedAt: submission.submittedAt.toISOString(),
    }))

    return NextResponse.json(formattedSubmissions)
  } catch (error) {
    console.error("[v0] Error fetching submissions:", error)
    return NextResponse.json({ error: "Failed to fetch submissions" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { formId, formTitle, data } = body
  

    const submission = await prisma.submission.create({
      data: {
        formId,
        formTitle,
        data: JSON.stringify(data),
      },
    })
   

    return NextResponse.json({
      id: submission.id,
      formId: submission.formId,
      formTitle: submission.formTitle,
      data: JSON.parse(submission.data),
      submittedAt: submission.submittedAt.toISOString(),
    })
  } catch (error) {
    console.error("[v0] Error creating submission:", error)
    return NextResponse.json({ error: "Failed to create submission" }, { status: 500 })
  }
}
