
// "use client"

// import { useForms } from "@/lib/forms-context"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { useState } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// export default function SubmissionsPage() {
//   const { forms, submissions } = useForms()
//   const [selectedFormId, setSelectedFormId] = useState<string>("all")

//   const filteredSubmissions =
//     selectedFormId === "all" ? submissions : submissions.filter((s) => s.formId === selectedFormId)

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold">Submissions</h1>
//           <p className="text-muted-foreground">View and manage form submissions</p>
//         </div>
//         <div className="w-64">
//           <Select value={selectedFormId} onValueChange={setSelectedFormId}>
//             <SelectTrigger>
//               <SelectValue placeholder="Filter by form" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Forms</SelectItem>
//               {forms.map((form) => (
//                 <SelectItem key={form.id} value={form.id}>
//                   {form.title}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>
//       </div>

//       {filteredSubmissions.length === 0 ? (
//         <Card>
//           <CardContent className="py-12 text-center">
//             <p className="text-muted-foreground">No submissions yet</p>
//           </CardContent>
//         </Card>
//       ) : (
//         <div className="space-y-4">
//           {filteredSubmissions
//             .slice()
//             .reverse()
//             .map((submission) => (
//               <Card key={submission.id}>
//                 <CardHeader>
//                   <div className="flex items-start justify-between">
//                     <div>
//                       <CardTitle className="text-lg">{submission.formTitle}</CardTitle>
//                       <CardDescription>{new Date(submission.submittedAt).toLocaleString()}</CardDescription>
//                     </div>
//                     <Badge>New</Badge>
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <Table>
//                     <TableHeader>
//                       <TableRow>
//                         <TableHead>Field</TableHead>
//                         <TableHead>Response</TableHead>
//                       </TableRow>
//                     </TableHeader>
//                     <TableBody>
//                       {Object.entries(submission.data).map(([key, value]) => (
//                         <TableRow key={key}>
//                           <TableCell className="font-medium">{key}</TableCell>
//                           <TableCell>{Array.isArray(value) ? value.join(", ") : String(value)}</TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 </CardContent>
//               </Card>
//             ))}
//         </div>
//       )}
//     </div>
//   )
// }



"use client"

import { useForms } from "@/lib/forms-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function SubmissionsPage() {
  // const { forms } = useForms()
  const [forms,setForms] = useState([])
  const [selectedFormId, setSelectedFormId] = useState<string>("all")

  const [submissions, setSubmissions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch submissions from API
  useEffect(() => {
    const fetchSubmissions = async () => {
      setLoading(true)
      setError(null)
      try {
        const url = selectedFormId === "all" ? "/api/submissions" : `/api/submissions?formId=${selectedFormId}`
        const response = await fetch(url)

        if (!response.ok) {
          throw new Error("Failed to fetch submissions")
        }

        const data = await response.json()
        setSubmissions(data)
      } catch (err) {
        console.error("[v0] Error fetching submissions:", err)
        setError("Failed to load submissions. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchSubmissions()
  }, [selectedFormId])

    useEffect(() => {
    const fetchForm = async () => {
      try {
        const response = await fetch("/api/forms")
        if (!response.ok) {
          throw new Error("Failed to fetch form data")
        }
        const forms = await response.json()
        const activeForm = forms.find((form: any) => form.isActive)
        setForms(forms)
      } catch (error) {
        console.error("Error fetching form:", error)
        // setFetchError("Failed to load form. Please try again later.")
      } finally {
        setLoading(false)
      }
    }
    fetchForm()
  }, [])

  const filteredSubmissions =
    selectedFormId === "all" ? submissions : submissions.filter((s) => s.formId === selectedFormId)

  if (loading) {
    return <div className="text-center py-12">Loading submissions...</div>
  }

  if (error) {
    return <div className="text-center py-12 text-destructive">{error}</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Submissions</h1>
          <p className="text-muted-foreground">View and manage form submissions</p>
        </div>
        <div className="w-64">
          <Select value={selectedFormId} onValueChange={setSelectedFormId}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by form" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Forms</SelectItem>
              {forms.map((form) => (
                <SelectItem key={form.id} value={form.id}>
                  {form.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredSubmissions.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No submissions yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredSubmissions
            .slice()
            .reverse()
            .map((submission) => (
              <Card key={submission.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{submission.formTitle}</CardTitle>
                      <CardDescription>{new Date(submission.submittedAt).toLocaleString()}</CardDescription>
                    </div>
                    <Badge>New</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Field</TableHead>
                        <TableHead>Response</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {Object.entries(submission.data).map(([key, value]) => (
                        <TableRow key={key}>
                          <TableCell className="font-medium">{key}</TableCell>
                          <TableCell>{Array.isArray(value) ? value.join(", ") : String(value)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            ))}
        </div>
      )}
    </div>
  )
}

