
// "use client"

// import { useState } from "react"
// import { useSubscription } from "@/lib/subscription-context"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { Input } from "@/components/ui/input"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Search, Users, Mail, Phone } from "lucide-react"

// export default function SubscribersPage() {
//   const { subscriptions, plans, updateSubscription, getPlanById } = useSubscription()
//   const [searchTerm, setSearchTerm] = useState("")
//   const [statusFilter, setStatusFilter] = useState<string>("all")

//   const filteredSubscriptions = subscriptions.filter((sub) => {
//     const matchesSearch =
//       sub.customerInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       sub.customerInfo.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       sub.customerInfo.phone.includes(searchTerm)

//     const matchesStatus = statusFilter === "all" || sub.status === statusFilter

//     return matchesSearch && matchesStatus
//   })

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "active":
//         return "default"
//       case "cancelled":
//         return "destructive"
//       case "expired":
//         return "secondary"
//       case "paused":
//         return "outline"
//       default:
//         return "secondary"
//     }
//   }

//   const handleStatusChange = (subId: string, newStatus: "active" | "cancelled" | "expired" | "paused") => {
//     updateSubscription(subId, { status: newStatus })
//   }

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString("en-IN", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     })
//   }

//   const activeCount = subscriptions.filter((s) => s.status === "active").length
//   const totalRevenue = subscriptions
//     .filter((s) => s.status === "active")
//     .reduce((sum, sub) => {
//       const plan = getPlanById(sub.planId)
//       return sum + (plan?.price || 0)
//     }, 0)

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold">Subscribers</h1>
//         <p className="text-muted-foreground mt-2">Manage your subscription customers</p>
//       </div>

//       <div className="grid gap-4 md:grid-cols-3">
//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Total Subscribers</CardTitle>
//             <Users className="h-4 w-4 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">{subscriptions.length}</div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
//             <Users className="h-4 w-4 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">{activeCount}</div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
//             <Users className="h-4 w-4 text-muted-foreground" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">₹{totalRevenue.toLocaleString()}</div>
//           </CardContent>
//         </Card>
//       </div>

//       <Card>
//         <CardHeader>
//           <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <CardTitle>All Subscribers</CardTitle>
//               <CardDescription>View and manage subscription details</CardDescription>
//             </div>
//             <div className="flex gap-2">
//               <div className="relative flex-1 sm:w-64">
//                 <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
//                 <Input
//                   placeholder="Search by name, email, or phone"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-8"
//                 />
//               </div>
//               <Select value={statusFilter} onValueChange={setStatusFilter}>
//                 <SelectTrigger className="w-32">
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Status</SelectItem>
//                   <SelectItem value="active">Active</SelectItem>
//                   <SelectItem value="cancelled">Cancelled</SelectItem>
//                   <SelectItem value="expired">Expired</SelectItem>
//                   <SelectItem value="paused">Paused</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent>
//           {filteredSubscriptions.length > 0 ? (
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>Customer</TableHead>
//                   <TableHead>Plan</TableHead>
//                   <TableHead>Status</TableHead>
//                   <TableHead>Start Date</TableHead>
//                   <TableHead>End Date</TableHead>
//                   <TableHead>Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {filteredSubscriptions.map((sub) => {
//                   const plan = getPlanById(sub.planId)
//                   return (
//                     <TableRow key={sub.id}>
//                       <TableCell>
//                         <div className="space-y-1">
//                           <div className="font-medium">{sub.customerInfo.name}</div>
//                           <div className="flex items-center gap-1 text-xs text-muted-foreground">
//                             <Mail className="h-3 w-3" />
//                             {sub.customerInfo.email}
//                           </div>
//                           <div className="flex items-center gap-1 text-xs text-muted-foreground">
//                             <Phone className="h-3 w-3" />
//                             {sub.customerInfo.phone}
//                           </div>
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <div className="space-y-1">
//                           <div className="font-medium">{plan?.name || "Unknown"}</div>
//                           <div className="text-sm text-muted-foreground">₹{plan?.price || 0}</div>
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <Badge variant={getStatusColor(sub.status)}>{sub.status}</Badge>
//                       </TableCell>
//                       <TableCell>{formatDate(sub.startDate)}</TableCell>
//                       <TableCell>{formatDate(sub.endDate)}</TableCell>
//                       <TableCell>
//                         <Select
//                           value={sub.status}
//                           onValueChange={(value: "active" | "cancelled" | "expired" | "paused") =>
//                             handleStatusChange(sub.id, value)
//                           }
//                         >
//                           <SelectTrigger className="w-32">
//                             <SelectValue />
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value="active">Active</SelectItem>
//                             <SelectItem value="paused">Paused</SelectItem>
//                             <SelectItem value="cancelled">Cancelled</SelectItem>
//                             <SelectItem value="expired">Expired</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </TableCell>
//                     </TableRow>
//                   )
//                 })}
//               </TableBody>
//             </Table>
//           ) : (
//             <div className="flex flex-col items-center justify-center py-12 text-center">
//               <Users className="h-12 w-12 text-muted-foreground mb-4" />
//               <h3 className="text-lg font-semibold mb-2">No subscribers found</h3>
//               <p className="text-sm text-muted-foreground">
//                 {searchTerm || statusFilter !== "all"
//                   ? "Try adjusting your filters"
//                   : "Subscribers will appear here once customers subscribe to your plans"}
//               </p>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   )
// }


"use client"

import { useState, useEffect } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Search, Users, Mail, Phone, Loader2 } from "lucide-react"

type Subscriber = {
  id: number
  name: string | null
  plan: any
  status: string | null
  startDate: string
  endDate: string | null
  actions: string
}

export default function SubscribersPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  // -------------------------------------------------
  // 1. FETCH ALL SUBSCRIBERS FROM API
  // -------------------------------------------------
  useEffect(() => {
    const fetchSubscribers = async () => {
      try {
        const res = await fetch("/api/subscribers")
        const json = await res.json()
        if (!res.ok) throw new Error(json.error ?? "Failed to fetch")
        setSubscribers(json.data ?? [])
      } catch (err) {
        console.error(err)
        alert("Could not load subscribers. Check console.")
      } finally {
        setLoading(false)
      }
    }

    fetchSubscribers()
  }, [])

  // -------------------------------------------------
  // 2. FILTERING (search + status)
  // -------------------------------------------------
  const filtered = subscribers.filter((s) => {
    const name = s.name ?? ""
    const planName = (s.plan?.name ?? "").toString()
    const matchesSearch =
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      planName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || s.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // -------------------------------------------------
  // 3. STATUS BADGE COLOR
  // -------------------------------------------------
  const getStatusColor = (status: string | null) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "default"
      case "cancelled":
        return "destructive"
      case "expired":
        return "secondary"
      case "paused":
        return "outline"
      default:
        return "secondary"
    }
  }

  // -------------------------------------------------
  // 4. UPDATE STATUS (calls PUT /api/subscribers/[id])
  // -------------------------------------------------
  const handleStatusChange = async (
    id: number,
    newStatus: "ACTIVE" | "PAUSED" | "CANCELLED" | "EXPIRED"
  ) => {
    try {
      const res = await fetch(`/api/subscribers/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error ?? "Failed to update")
      }

      // Optimistically update UI
      setSubscribers((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
      )
    } catch (err: any) {
      console.error(err)
      alert(err.message)
    }
  }

  // -------------------------------------------------
  // 5. HELPERS
  // -------------------------------------------------
  const formatDate = (d: string | null) => {
    if (!d) return "—"
    return new Date(d).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const activeCount = subscribers.filter((s) => s.status === "ACTIVE").length
  const totalRevenue = subscribers
    .filter((s) => s.status === "ACTIVE")
    .reduce((sum, s) => sum + ((s.plan?.price as number) ?? 0), 0)

  // -------------------------------------------------
  // 6. RENDER
  // -------------------------------------------------
  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Subscribers</h1>
        <p className="text-muted-foreground mt-2">
          Manage your subscription customers
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Subscribers
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subscribers.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Subscriptions
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Monthly Revenue
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{totalRevenue.toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table Card */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>All Subscribers</CardTitle>
              <CardDescription>
                View and manage subscription details
              </CardDescription>
            </div>

            <div className="flex gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or plan"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="PAUSED">Paused</SelectItem>
                  <SelectItem value="CANCELLED">Cancelled</SelectItem>
                  <SelectItem value="EXPIRED">Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {filtered.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filtered.map((sub) => (
                  <TableRow key={sub.id}>
                    {/* Customer */}
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium">{sub.name ?? "—"}</div>
                        {/* You can store email/phone in plan or add columns later */}
                      </div>
                    </TableCell>

                    {/* Plan */}
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium">
                          {sub.plan?.name ?? "—"}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          ₹{sub.plan?.price ?? 0}
                        </div>
                      </div>
                    </TableCell>

                    {/* Status Badge */}
                    <TableCell>
                      <Badge variant={getStatusColor(sub.status)}>
                        {sub.status ?? "—"}
                      </Badge>
                    </TableCell>

                    {/* Dates */}
                    <TableCell>{formatDate(sub.startDate)}</TableCell>
                    <TableCell>{formatDate(sub.endDate)}</TableCell>

                    {/* Status Selector */}
                    <TableCell>
                      <Select
                        value={sub.status ?? ""}
                        onValueChange={(
                          v: "ACTIVE" | "PAUSED" | "CANCELLED" | "EXPIRED"
                        ) => handleStatusChange(sub.id, v)}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ACTIVE">Active</SelectItem>
                          <SelectItem value="PAUSED">Paused</SelectItem>
                          <SelectItem value="CANCELLED">Cancelled</SelectItem>
                          <SelectItem value="EXPIRED">Expired</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                No subscribers found
              </h3>
              <p className="text-sm text-muted-foreground">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your filters"
                  : "Subscribers will appear here once customers subscribe"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}