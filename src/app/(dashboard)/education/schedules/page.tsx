"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface ScheduleBlock {
  academy_name: string
  subject: string
  startHour: number
  startMinute: number
  endHour: number
  endMinute: number
  days: number[] // 0=Mon, 6=Sun
  color: string
  bgColor: string
}

interface ChildSchedule {
  id: string
  name: string
  schedules: ScheduleBlock[]
}

const dayLabels = ["월", "화", "수", "목", "금", "토", "일"]

const childSchedules: ChildSchedule[] = [
  {
    id: "minjun",
    name: "민준",
    schedules: [
      {
        academy_name: "정상수학학원",
        subject: "수학",
        startHour: 15,
        startMinute: 0,
        endHour: 16,
        endMinute: 30,
        days: [0, 2, 4], // 월, 수, 금
        color: "text-blue-700",
        bgColor: "bg-blue-50 border-blue-200",
      },
      {
        academy_name: "YBM영어학원",
        subject: "영어",
        startHour: 16,
        startMinute: 0,
        endHour: 17,
        endMinute: 30,
        days: [1, 3], // 화, 목
        color: "text-green-700",
        bgColor: "bg-green-50 border-green-200",
      },
      {
        academy_name: "피아노학원",
        subject: "피아노",
        startHour: 10,
        startMinute: 0,
        endHour: 11,
        endMinute: 0,
        days: [5], // 토
        color: "text-purple-700",
        bgColor: "bg-purple-50 border-purple-200",
      },
    ],
  },
  {
    id: "seoyeon",
    name: "서연",
    schedules: [
      {
        academy_name: "피아노학원",
        subject: "피아노",
        startHour: 14,
        startMinute: 0,
        endHour: 15,
        endMinute: 0,
        days: [0, 3], // 월, 목
        color: "text-purple-700",
        bgColor: "bg-purple-50 border-purple-200",
      },
      {
        academy_name: "미술나라",
        subject: "미술",
        startHour: 15,
        startMinute: 30,
        endHour: 17,
        endMinute: 0,
        days: [1, 4], // 화, 금
        color: "text-pink-700",
        bgColor: "bg-pink-50 border-pink-200",
      },
      {
        academy_name: "YBM영어학원",
        subject: "영어",
        startHour: 16,
        startMinute: 0,
        endHour: 17,
        endMinute: 30,
        days: [2, 5], // 수, 토
        color: "text-green-700",
        bgColor: "bg-green-50 border-green-200",
      },
    ],
  },
]

// Time slots from 9:00 to 20:00
const timeSlots = Array.from({ length: 12 }, (_, i) => i + 9)

function formatTime(hour: number, minute: number) {
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
}

function getBlocksForDayAndHour(schedules: ScheduleBlock[], dayIndex: number, hour: number) {
  return schedules.filter(
    (s) =>
      s.days.includes(dayIndex) &&
      hour >= s.startHour &&
      hour < s.endHour
  )
}

function isBlockStart(schedule: ScheduleBlock, hour: number) {
  return schedule.startHour === hour
}

function getBlockSpan(schedule: ScheduleBlock) {
  return schedule.endHour - schedule.startHour + (schedule.endMinute > 0 ? 0 : -1) + 1
}

export default function SchedulesPage() {
  const [selectedChild, setSelectedChild] = useState("minjun")

  const currentSchedules =
    childSchedules.find((c) => c.id === selectedChild)?.schedules ?? []

  return (
    <div className="space-y-6">
      <PageHeader title="학원 시간표">
        <Button variant="outline" size="sm" asChild>
          <Link href="/education">
            <ArrowLeft className="h-4 w-4 mr-1" />
            교육 홈
          </Link>
        </Button>
      </PageHeader>

      <Tabs value={selectedChild} onValueChange={setSelectedChild}>
        <TabsList>
          {childSchedules.map((child) => (
            <TabsTrigger key={child.id} value={child.id}>
              {child.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {childSchedules.map((child) => (
          <TabsContent key={child.id} value={child.id}>
            {/* Legend */}
            <div className="flex flex-wrap gap-2 mb-4">
              {child.schedules.map((s) => (
                <Badge
                  key={s.academy_name}
                  variant="secondary"
                  className={cn("text-xs", s.bgColor, s.color)}
                >
                  {s.academy_name}
                </Badge>
              ))}
            </div>

            {/* Timetable */}
            <Card>
              <CardContent className="p-0 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse">
                  <thead>
                    <tr>
                      <th className="w-16 border-b border-r p-2 text-xs text-muted-foreground font-medium">
                        시간
                      </th>
                      {dayLabels.map((day, i) => (
                        <th
                          key={i}
                          className={cn(
                            "border-b p-2 text-xs font-medium",
                            i === 5 ? "text-blue-600" : i === 6 ? "text-red-500" : "text-foreground"
                          )}
                        >
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {timeSlots.map((hour) => (
                      <tr key={hour} className="h-14">
                        <td className="border-r border-b p-2 text-xs text-muted-foreground text-center font-mono">
                          {formatTime(hour, 0)}
                        </td>
                        {dayLabels.map((_, dayIndex) => {
                          const blocks = getBlocksForDayAndHour(
                            currentSchedules,
                            dayIndex,
                            hour
                          )
                          const startBlock = blocks.find((b) => isBlockStart(b, hour))

                          if (blocks.length > 0 && !startBlock) {
                            // Part of a multi-hour block, skip rendering
                            return null
                          }

                          if (startBlock) {
                            const span = getBlockSpan(startBlock)
                            return (
                              <td
                                key={dayIndex}
                                rowSpan={span}
                                className="border-b p-1"
                              >
                                <div
                                  className={cn(
                                    "h-full rounded-md border p-2 text-xs",
                                    startBlock.bgColor,
                                    startBlock.color
                                  )}
                                >
                                  <p className="font-semibold text-[11px] leading-tight">
                                    {startBlock.academy_name}
                                  </p>
                                  <p className="mt-0.5 opacity-80 text-[10px]">
                                    {formatTime(startBlock.startHour, startBlock.startMinute)} -{" "}
                                    {formatTime(startBlock.endHour, startBlock.endMinute)}
                                  </p>
                                </div>
                              </td>
                            )
                          }

                          return (
                            <td key={dayIndex} className="border-b p-1">
                              <div className="h-full" />
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
