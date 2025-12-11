"use client";

import { subjectOverviewSummary } from "@/ai/flows/subject-overview-summary";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";
import { useState } from "react";

type SubjectSummaryGeneratorProps = {
  subjectName: string;
  topicDetails: string;
};

export default function SubjectSummaryGenerator({
  subjectName,
  topicDetails,
}: SubjectSummaryGeneratorProps) {
  const [showDialog, setShowDialog] = useState(false);
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setShowDialog(true);
    try {
      const result = await subjectOverviewSummary({ subjectName, topicDetails });
      setSummary(result.summary);
    } catch (error) {
      console.error("Failed to generate summary:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description:
          "Could not generate subject summary. Please try again later.",
      });
      setShowDialog(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        onClick={handleGenerateSummary}
        className="w-full"
        disabled={isLoading}
      >
        {isLoading && !summary ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        Generate Summary
      </Button>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-headline">
              Summary for {subjectName}
            </DialogTitle>
            <DialogDescription>
              Here is an AI-generated summary of the main topics.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 min-h-[10rem] flex items-center justify-center">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center gap-4 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">
                  Generating your summary...
                </p>
              </div>
            ) : (
              <p className="text-sm leading-relaxed">{summary}</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
