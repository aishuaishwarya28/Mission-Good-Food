"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Database,
  Search,
  Building2,
  ArrowRight,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Play,
  Pause,
  RotateCcw,
  Activity,
  TrendingUp,
  Zap,
} from "lucide-react"
import styles from '../../styles/common.module.css'
import { sync } from "framer-motion"

// Mock data for sync status
const syncSources = [
  {
    id: "erp",
    name: "ERP System",
    icon: Building2,
    status: "connected",
    lastSync: "2024-01-15 14:30:00",
    health: 98,
    color: "bg-blue-500",
  },
  {
    id: "ecommerce",
    name: "eCommerce Platform",
    icon: Database,
    status: "connected",
    lastSync: "2024-01-15 14:32:00",
    health: 95,
    color: "bg-green-500",
  },
  {
    id: "typesense",
    name: "TypeSense",
    icon: Search,
    status: "connected",
    lastSync: "2024-01-15 14:31:00",
    health: 100,
    color: "bg-purple-500",
  },
]

const syncFlows = [
  {
    id: "erp-to-typesense",
    from: "ERP System",
    to: "TypeSense",
    fromId: "erp",
    toId: "typesense",
    dataTypes: ["Products", "Categories"],
    status: "active",
    lastRun: "2024-01-15 14:30:00",
    nextRun: "2024-01-15 15:00:00",
    frequency: "Every 30 minutes",
    recordsProcessed: 1200,
    errors: 0,
  },
]


export default function SyncMonitor() {
  const [isAutoRefresh, setIsAutoRefresh] = useState(true)
  const [selectedTimeRange, setSelectedTimeRange] = useState("24h")
  const [activeSyncs, setActiveSyncs] = useState(0)
  const [syncLoading, setSyncLoading] = useState(false)
  const [totalRecordsSynced, setTotalRecordsSynced] = useState(0)

  useEffect(() => {
    if (isAutoRefresh) {
      const interval = setInterval(() => {
        // Simulate real-time updates
        setActiveSyncs(Math.floor(Math.random() * 3))
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [isAutoRefresh])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "info":
        return <Clock className="h-4 w-4 text-blue-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "connected":
        return (
          <Badge variant="default" className="bg-green-500">
            Connected
          </Badge>
        )
      case "disconnected":
        return <Badge variant="destructive">Disconnected</Badge>
      case "syncing":
        return <Badge variant="secondary">Syncing</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const triggerManualSync = async (flowId: string) => {
    try {
      setSyncLoading(true)
      const response = await fetch(`/api/syncProducts`)
      const data = await response.json()
     
      setTotalRecordsSynced(data.products_count || 0)
    } catch (error) {
      console.error("Sync error:", error)
    } finally {
      setSyncLoading(false)
    }
  }

  return (
    <div className=" space-y-6 p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className={`${styles.dashboardHeading} text-lg sm:text-xl md:text-2xl lg:text-3xl`}>Sync Monitor</h1>
          <p className={`${styles.productDescription} text-sm sm:text-base`}>Monitor and manage data synchronization across systems</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            variant={isAutoRefresh ? "default" : "outline"}
            onClick={() => setIsAutoRefresh(!isAutoRefresh)}
            size="sm"
            className="text-xs sm:text-sm"
          >
            {isAutoRefresh ? <Pause className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" /> : <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />}
            Auto Refresh
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-xs sm:text-sm"
          >
            <RotateCcw className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            Refresh Now
          </Button>
        </div>
      </div>

      {/* System Status Overview */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`${styles.productDescription} text-xs sm:text-sm font-medium`}>Active Syncs</CardTitle>
            <Activity className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`${styles.productPrice} text-lg sm:text-xl md:text-2xl font-bold`}>{activeSyncs}</div>
            <p className={`${styles.productDescription} text-xs sm:text-sm`}>Currently running</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`${styles.productDescription} text-xs sm:text-sm`}>Success Rate</CardTitle>
            <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`${styles.productPrice} text-lg sm:text-xl md:text-2xl font-bold`}>98.5%</div>
            <p className={`${styles.productDescription} text-xs sm:text-sm`}>Last 24 hours</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`${styles.productDescription} text-xs sm:text-sm`}>Records Synced</CardTitle>
            <Database className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`${styles.productPrice} text-lg sm:text-xl md:text-2xl font-bold`}>12,450</div>
            <p className={`${styles.productDescription} text-xs sm:text-sm`}>Today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`${styles.productDescription} text-xs sm:text-sm`}>Avg Sync Time</CardTitle>
            <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`${styles.productPrice} text-lg sm:text-xl md:text-2xl font-bold`}>2.3s</div>
            <p className={`${styles.productDescription} text-xs sm:text-sm`}>Per operation</p>
          </CardContent>
        </Card>
      </div>

      {/* System Health */}
      {/* <Card>
        <CardHeader>
          <CardTitle>System Health</CardTitle>
          <CardDescription>Current status of all connected systems</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {syncSources.map((source) => {
              const IconComponent = source.icon
              return (
                <div key={source.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                  <div className={`p-3 rounded-full ${source.color}`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{source.name}</h3>
                      {getStatusBadge(source.status)}
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Health</span>
                        <span>{source.health}%</span>
                      </div>
                      <Progress value={source.health} className="mt-1" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Last sync: {source.lastSync}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card> */}

      <Tabs defaultValue="flows" className="space-y-4">
        <TabsList>
          <TabsTrigger value="flows" className={` ${styles.productDescription} text-sm`}>Sync Flows</TabsTrigger>
          {/* <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          <TabsTrigger value="logs">Detailed Logs</TabsTrigger> */}
        </TabsList>

        <TabsContent value="flows" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className={`${styles.dashboardHeading} text-lg sm:text-xl md:text-2xl lg:text-3xl`}>Data Sync Flows</CardTitle>
              <CardDescription className="text-sm sm:text-base">Configure and monitor data synchronization between systems</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {syncFlows.map((flow) => (
                  <div key={flow.id} className="border rounded-lg p-3 sm:p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-sm sm:text-base">{flow.from}</span>
                        <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                        <span className="font-medium text-sm sm:text-base">{flow.to}</span>
                        <Badge variant={flow.status === "active" ? "default" : "secondary"} className="text-xs sm:text-sm">{flow.status}</Badge>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button size="sm" className="text-xs sm:text-sm">
                              <Zap className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                              Manual Sync
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="bg-white">
                            <AlertDialogHeader>
                              <AlertDialogTitle className="text-base sm:text-lg">Trigger Manual Sync</AlertDialogTitle>
                              <AlertDialogDescription className="text-sm sm:text-base">
                                This will start a manual synchronization from {flow.from} to {flow.to}. This may take a few minutes to complete.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel className="text-xs sm:text-sm">Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => triggerManualSync(flow.id)}
                                disabled={syncLoading}
                                className="text-xs sm:text-sm"
                              >
                                {syncLoading ? "Syncing..." : "Start Sync"}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                        <Button variant="outline" size="sm" className="text-xs sm:text-sm">
                          Configure
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground">Data Types</p>
                        <p className="font-medium">{flow.dataTypes.join(", ")}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Frequency</p>
                        <p className="font-medium">{flow.frequency}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Last Run</p>
                        <p className="font-medium">{flow.lastRun}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Next Run</p>
                        <p className="font-medium">{flow.nextRun}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-xs sm:text-sm">
                        <span className="text-green-600">
                          <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 inline mr-1" />
                          {totalRecordsSynced} products processed
                        </span>
                        {flow.errors > 0 && (
                          <span className="text-red-600">
                            <XCircle className="h-3 w-3 sm:h-4 sm:w-4 inline mr-1" />
                            {flow.errors} errors
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest synchronization events and status updates</CardDescription>
                </div>
                <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1h">Last Hour</SelectItem>
                    <SelectItem value="24h">Last 24 Hours</SelectItem>
                    <SelectItem value="7d">Last 7 Days</SelectItem>
                    <SelectItem value="30d">Last 30 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            {/* <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4 p-3 border rounded-lg">
                    {getStatusIcon(activity.status)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">{activity.message}</p>
                        <span className="text-sm text-muted-foreground">{activity.timestamp}</span>
                      </div>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                        <span>{activity.flow}</span>
                        {activity.records > 0 && <span>{activity.records} records</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent> 
          </Card>
        </TabsContent> */}

        {/* <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Sync Logs</CardTitle>
              <CardDescription>Comprehensive logging of all synchronization operations</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Flow</TableHead>
                    <TableHead>Operation</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Records</TableHead>
                    <TableHead>Duration</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>2024-01-15 14:30:00</TableCell>
                    <TableCell>ERP → TypeSense</TableCell>
                    <TableCell>Product Sync</TableCell>
                    <TableCell>
                      <Badge variant="default">Success</Badge>
                    </TableCell>
                    <TableCell>1,250</TableCell>
                    <TableCell>2.3s</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2024-01-15 14:32:00</TableCell>
                    <TableCell>eCommerce → ERP</TableCell>
                    <TableCell>Order Sync</TableCell>
                    <TableCell>
                      <Badge variant="secondary">Warning</Badge>
                    </TableCell>
                    <TableCell>45</TableCell>
                    <TableCell>1.8s</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2024-01-15 14:20:00</TableCell>
                    <TableCell>eCommerce → ERP</TableCell>
                    <TableCell>Customer Sync</TableCell>
                    <TableCell>
                      <Badge variant="destructive">Error</Badge>
                    </TableCell>
                    <TableCell>0</TableCell>
                    <TableCell>30s</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent> */}
      </Tabs>
    </div>
  )
}



