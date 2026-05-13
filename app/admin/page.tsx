"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { ShoppingCart, Package, Users, DollarSign, TrendingUp, TrendingDown, Eye, Edit } from "lucide-react"
import styles from '../styles/common.module.css'

const salesData = [
  { name: "Jan", sales: 4000, orders: 240 },
  { name: "Feb", sales: 3000, orders: 198 },
  { name: "Mar", sales: 5000, orders: 300 },
  { name: "Apr", sales: 4500, orders: 278 },
  { name: "May", sales: 6000, orders: 389 },
  { name: "Jun", sales: 5500, orders: 349 },
]

const categoryData = [
  { name: "Electronics", value: 400, color: "#0088FE" },
  { name: "Clothing", value: 300, color: "#00C49F" },
  { name: "Books", value: 200, color: "#FFBB28" },
  { name: "Home", value: 100, color: "#FF8042" },
]

const recentOrders = [
  { id: "#3210", customer: "John Doe", amount: "$299.99", status: "completed" },
  { id: "#3211", customer: "Jane Smith", amount: "$149.50", status: "processing" },
  { id: "#3212", customer: "Bob Johnson", amount: "$89.99", status: "shipped" },
  { id: "#3213", customer: "Alice Brown", amount: "$199.99", status: "pending" },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className={`${styles.dashboardHeading} text-xs sm:text-sm md:text-base lg:text-2xl`}>
          CW Suite Dashboard
        </h1>
        <div className="flex space-x-2">
          <Button variant="outline" className="text-xs sm:text-sm md:text-base px-2 sm:px-3 md:px-4">
            <Eye className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            View Store
          </Button>
          <Button className="text-xs sm:text-sm md:text-base px-2 sm:px-3 md:px-4">
            <Edit className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            Quick Edit
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={` ${styles.productDescription} text-sm font-medium`}>Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`${styles.productPrice} text-2xl font-bold`}>$45,231.89</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                +20.1%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={` ${styles.productDescription} text-sm font-medium`}>Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`${styles.productPrice} text-2xl font-bold`}>+2350</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                +180.1%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={` ${styles.productDescription} text-sm font-medium`}>Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`${styles.productPrice} text-2xl font-bold`}>+12,234</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600 flex items-center">
                <TrendingDown className="h-3 w-3 mr-1" />
                -19%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={` ${styles.productDescription} text-sm font-medium`}>Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`${styles.productPrice} text-2xl font-bold`}>+573</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                +201
              </span>
              since last hour
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Sales Chart */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className={`${styles.dashboardHeading} text-sm sm:text-md md:text-lg lg:text-2xl`}>Sales Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle className={`${styles.dashboardHeading} text-sm sm:text-md md:text-lg lg:text-2xl`}>Category Distribution</CardTitle>
            <CardDescription className={` ${styles.productDescription} text-sm font-medium`}>Sales by product category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value" label>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle className={`${styles.dashboardHeading} text-sm sm:text-md md:text-lg lg:text-2xl`}>Recent Orders</CardTitle>
          <CardDescription className={` ${styles.productDescription} text-sm font-medium`}>You have 23 orders this week.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className={` ${styles.productDescription} text-sm font-medium`}>{order.id}</p>
                    <p className={` ${styles.productDescription} text-sm font-medium`}>{order.customer}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className={`${styles.productPrice} text-md font-bold`}>{order.amount}</div>
                  <Badge
                    variant={
                      order.status === "completed"
                        ? "default"
                        : order.status === "processing"
                          ? "secondary"
                          : order.status === "shipped"
                            ? "outline"
                            : "destructive"
                    }
                  >
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}