"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { attendance } from "@/lib/data";

export default function AttendancePage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  const presentDays = attendance
    .filter((a) => a.status === 'Present')
    .map((a) => a.date);
  const absentDays = attendance
    .filter((a) => a.status === 'Absent')
    .map((a) => a.date);
  const lateDays = attendance
    .filter((a) => a.status === 'Late')
    .map((a) => a.date);

  const modifiers = {
    present: presentDays,
    absent: absentDays,
    late: lateDays,
  };

  const modifiersStyles = {
    present: {
      backgroundColor: 'hsl(var(--primary) / 0.2)',
      color: 'hsl(var(--primary-foreground))',
    },
    absent: {
      backgroundColor: 'hsl(var(--destructive) / 0.2)',
      color: 'hsl(var(--destructive))',
    },
    late: {
      backgroundColor: 'hsl(var(--accent) / 0.2)',
      color: 'hsl(var(--accent-foreground))',
    },
  };

  const legend = (
    <div className="mt-6 flex items-center justify-center space-x-4 text-sm">
      <div className="flex items-center gap-2">
        <div className="h-3 w-3 rounded-full" style={modifiersStyles.present}></div> Present
      </div>
      <div className="flex items-center gap-2">
        <div className="h-3 w-3 rounded-full" style={modifiersStyles.late}></div> Late
      </div>
      <div className="flex items-center gap-2">
        <div className="h-3 w-3 rounded-full" style={modifiersStyles.absent}></div> Absent
      </div>
    </div>
  );

  return (
    <>
      <h1 className="text-2xl font-semibold md:text-3xl font-headline">My Attendance</h1>
      <Card>
        <CardHeader>
          <CardTitle>Attendance Record</CardTitle>
          <CardDescription>Your attendance for the current school term.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
            <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border"
                modifiers={modifiers}
                modifiersStyles={modifiersStyles}
            />
            {legend}
        </CardContent>
      </Card>
    </>
  );
}
