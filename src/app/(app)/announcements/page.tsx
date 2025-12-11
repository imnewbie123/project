import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { announcements } from "@/lib/data";
import { Megaphone } from "lucide-react";

export default function AnnouncementsPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold md:text-3xl font-headline">
        Announcements
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>School Updates</CardTitle>
          <CardDescription>
            All recent announcements are listed below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {announcements.map((ann) => (
              <AccordionItem value={ann.id} key={ann.id}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-4 text-left">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Megaphone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{ann.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {ann.author} - {ann.date}
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pl-16 text-muted-foreground">
                  {ann.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </>
  );
}
