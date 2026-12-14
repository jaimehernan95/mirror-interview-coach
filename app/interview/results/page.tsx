import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import ResultsContent from "./ResultsContent";

function ResultsLoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-white font-mono">
      <div className="flex items-center gap-3">
        <Loader2 className="w-6 h-6 animate-spin text-cyber-cyan" />
        <span>Loading Session Results from Atlas...</span>
      </div>
    </div>
  );
}

export default function InterviewResultsPage() {
  return (
    <Suspense fallback={<ResultsLoadingFallback />}>
      <ResultsContent />
    </Suspense>
  );
}
