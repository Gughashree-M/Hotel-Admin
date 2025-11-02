"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const occupancyData = [
  { name: "Mon", occupancy: 65, available: 35 },
  { name: "Tue", occupancy: 72, available: 28 },
  { name: "Wed", occupancy: 58, available: 42 },
  { name: "Thu", occupancy: 78, available: 22 },
  { name: "Fri", occupancy: 85, available: 15 },
  { name: "Sat", occupancy: 92, available: 8 },
  { name: "Sun", occupancy: 88, available: 12 },
]

const revenueData = [
  { name: "Week 1", revenue: 8400 },
  { name: "Week 2", revenue: 9200 },
  { name: "Week 3", revenue: 7800 },
  { name: "Week 4", revenue: 11200 },
]

export function DashboardCharts() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Occupancy Rate</CardTitle>
          <CardDescription>Weekly occupancy trend</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={occupancyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="occupancy" stackId="a" fill="var(--chart-1)" />
              <Bar dataKey="available" stackId="a" fill="var(--chart-2)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Revenue</CardTitle>
          <CardDescription>Weekly revenue overview</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="var(--chart-1)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
