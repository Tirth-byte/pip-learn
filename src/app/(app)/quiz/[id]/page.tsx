import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { X } from "lucide-react";

export default function QuizPage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-6rem)] animate-in fade-in duration-300 max-w-4xl mx-auto w-full pb-10">
      <div className="flex items-center justify-between mb-12 mt-4 border-b border-neutral-100 pb-4">
        <Link href="/courses/python/control-flow/lesson-4" className="text-neutral-500 hover:text-neutral-900 transition-colors px-2 py-1 -ml-2 rounded hover:bg-neutral-100 flex items-center gap-1.5 text-sm font-medium">
          <X className="size-4" /> Exit Quiz
        </Link>
        <div className="flex-1 max-w-md mx-8 flex items-center gap-4">
          <Progress value={33} className="h-1.5 flex-1 bg-neutral-100" />
        </div>
        <div className="text-sm font-medium text-neutral-500 w-12 text-right">1 / 3</div>
      </div>

      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full mt-4">
        <h2 className="text-2xl font-bold text-neutral-900 mb-8 tracking-tight">
          Which loop is best used when you know exactly how many times you need to iterate?
        </h2>

        <div className="grid gap-3 w-full">
          <label className="flex items-center gap-3 p-4 border border-neutral-200 rounded-md cursor-pointer hover:bg-neutral-50 transition-colors bg-white shadow-none group">
            <div className="flex items-center justify-center size-4 rounded-full border border-neutral-300 group-hover:border-neutral-400 bg-white">
              <div className="size-1.5 rounded-full bg-transparent"></div>
            </div>
            <span className="font-medium text-neutral-800 text-sm">while loop</span>
            <input type="radio" name="answer" className="hidden" />
          </label>
          <label className="flex items-center gap-3 p-4 border border-neutral-200 rounded-md cursor-pointer hover:bg-neutral-50 transition-colors bg-white shadow-none group">
            <div className="flex items-center justify-center size-4 rounded-full border border-neutral-300 group-hover:border-neutral-400 bg-white">
              <div className="size-1.5 rounded-full bg-transparent"></div>
            </div>
            <span className="font-medium text-neutral-800 text-sm">do-while loop</span>
            <input type="radio" name="answer" className="hidden" />
          </label>
          <label className="flex items-center gap-3 p-4 border border-neutral-300 rounded-md cursor-pointer transition-colors bg-neutral-50 shadow-none">
            <div className="flex items-center justify-center size-4 rounded-full border border-neutral-900 bg-white">
              <div className="size-1.5 rounded-full bg-neutral-900"></div>
            </div>
            <span className="font-semibold text-neutral-900 text-sm">for loop</span>
            <input type="radio" name="answer" className="hidden" defaultChecked />
          </label>
          <label className="flex items-center gap-3 p-4 border border-neutral-200 rounded-md cursor-pointer hover:bg-neutral-50 transition-colors bg-white shadow-none group">
            <div className="flex items-center justify-center size-4 rounded-full border border-neutral-300 group-hover:border-neutral-400 bg-white">
              <div className="size-1.5 rounded-full bg-transparent"></div>
            </div>
            <span className="font-medium text-neutral-800 text-sm">infinite loop</span>
            <input type="radio" name="answer" className="hidden" />
          </label>
        </div>

        <div className="mt-12 w-full flex justify-end">
          <Button className="h-9 px-6 shadow-none text-sm font-medium rounded-md bg-black text-white hover:bg-neutral-800" asChild>
            <Link href="/quiz/1/complete">Check Answer</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
