import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { subjects } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import SubjectSummaryGenerator from "./_components/SubjectSummaryGenerator";

export default function SubjectsPage() {
  return (
    <>
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold md:text-3xl font-headline">
          My Subjects
        </h1>
        <p className="text-muted-foreground">
          An overview of your subjects. You can generate an AI summary for each
          topic.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
        {subjects.map((subject) => {
          const image = PlaceHolderImages.find((p) => p.id === subject.imageId);
          return (
            <Card key={subject.id} className="overflow-hidden flex flex-col shadow-md hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                {image && (
                  <div className="aspect-video relative">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                <CardTitle className="font-headline text-xl mb-1">
                  {subject.name}
                </CardTitle>
                <CardDescription>{subject.description}</CardDescription>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <SubjectSummaryGenerator
                  subjectName={subject.name}
                  topicDetails={subject.topicDetails}
                />
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </>
  );
}
