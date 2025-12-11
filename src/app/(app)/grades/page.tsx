import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { grades } from "@/lib/data";

export default function GradesPage() {
  const validGrades = grades.filter(g => g.final !== null);
  const averageGrade = (validGrades.reduce((acc, g) => acc + (g.final || 0), 0) / validGrades.length).toFixed(2);

  return (
    <>
      <h1 className="text-2xl font-semibold md:text-3xl font-headline">My Grades</h1>
      <Card>
        <CardHeader>
          <CardTitle>Semester Report</CardTitle>
          <CardDescription>An overview of your academic performance.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead className="hidden sm:table-cell">Teacher</TableHead>
                <TableHead className="text-right">Semester 1</TableHead>
                <TableHead className="text-right">Semester 2</TableHead>
                <TableHead className="text-right">Final Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {grades.map((grade) => (
                <TableRow key={grade.subject}>
                  <TableCell className="font-medium">{grade.subject}</TableCell>
                  <TableCell className="hidden sm:table-cell">{grade.teacher}</TableCell>
                  <TableCell className="text-right">{grade.semester1 ?? 'N/A'}</TableCell>
                  <TableCell className="text-right">{grade.semester2 ?? 'N/A'}</TableCell>
                  <TableCell className="text-right font-bold">{grade.final ?? 'N/A'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="flex-col items-end pt-4">
            <div className="text-right">
                <p className="text-sm text-muted-foreground">Overall Average</p>
                <p className="text-2xl font-bold">{averageGrade}</p>
            </div>
        </CardFooter>
      </Card>
    </>
  );
}
