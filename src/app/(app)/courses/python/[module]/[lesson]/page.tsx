import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Check } from "lucide-react";

export default async function LessonPage({ params }: { params: Promise<{ module: string, lesson: string }> }) {
  const { module, lesson } = await params;
  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-3xl mx-auto py-8 pb-24">
      <div className="border-b border-neutral-100 pb-4">
        <Link href={`/courses/python/${module}`} className="text-sm font-medium text-neutral-500 hover:text-neutral-900 flex items-center mb-6 w-fit transition-colors">
          <ArrowLeft className="mr-1.5 size-4" /> Back to Module
        </Link>
        <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 mb-2">
          <BookOpen className="size-3.5" />
          <span>8 min read</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Introduction to Loops</h1>
      </div>

      <div className="prose prose-neutral max-w-none text-neutral-700">
        <p className="text-base leading-relaxed mb-6">
          In programming, we often need to execute a block of code multiple times. Instead of copying and pasting the same code over and over, we use <strong>loops</strong>.
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-4 pb-2 border-b border-neutral-100 text-neutral-900 tracking-tight">Why do we need loops?</h2>
        <p className="mb-4 text-base leading-relaxed">
          Imagine you need to print the numbers from 1 to 100. Writing `print(1)`, `print(2)`, ..., `print(100)` is tedious and error-prone. Loops allow us to automate repetitive tasks efficiently.
        </p>

        <div className="bg-[#F7F7F5] border border-neutral-200 rounded-md p-4 my-6 font-mono text-sm text-neutral-800 shadow-none overflow-x-auto">
          <div className="text-neutral-400 mb-2 font-medium"># Without loops:</div>
          <div className="leading-loose tracking-wide">
            <div><span className="text-neutral-500">print</span>(1)</div>
            <div><span className="text-neutral-500">print</span>(2)</div>
            <div><span className="text-neutral-500">print</span>(3)</div>
          </div>
          <div className="text-neutral-400 mt-2 font-medium"># ... this gets boring quickly</div>
        </div>

        <h2 className="text-xl font-semibold mt-10 mb-4 pb-2 border-b border-neutral-100 text-neutral-900 tracking-tight">Types of Loops in Python</h2>
        <p className="mb-4 text-base leading-relaxed">
          Python provides two main types of loops:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-neutral-400">
          <li className="leading-relaxed text-base"><strong>for loops:</strong> Used for iterating over a sequence (like a list, tuple, dictionary, set, or string).</li>
          <li className="leading-relaxed text-base"><strong>while loops:</strong> Used to execute a block of statements repeatedly as long as a condition is true.</li>
        </ul>

        <div className="bg-[#F7F7F5] border border-neutral-200 rounded-md p-4 my-6 font-mono text-sm text-neutral-800 shadow-none overflow-x-auto">
          <div className="text-neutral-400 mb-2 font-medium"># A simple for loop example</div>
          <div className="leading-loose tracking-wide">
            <div><span className="text-neutral-900 font-semibold">for</span> i <span className="text-neutral-900 font-semibold">in</span> <span className="text-neutral-500">range</span>(5):</div>
            <div className="pl-6"><span className="text-neutral-500">print</span>(i)</div>
          </div>
        </div>

        <div className="bg-[#F7F7F5] p-4 rounded-md border border-neutral-200 my-8 flex gap-3 items-start shadow-none">
          <div className="bg-white p-1.5 rounded border border-neutral-200 shadow-none shrink-0 flex items-center justify-center size-7">
            <span className="text-neutral-900 font-bold text-lg leading-none">!</span>
          </div>
          <div>
            <h4 className="font-semibold text-neutral-900 mb-1 text-sm">Key Takeaway</h4>
            <p className="text-neutral-600 text-sm leading-relaxed m-0">
              Loops are the foundation of automation in programming. Mastering them is essential for writing efficient, DRY (Don't Repeat Yourself) code.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-neutral-100 mt-12">
        <Button variant="outline" className="w-full sm:w-auto h-9 px-4 shadow-none rounded-md border-neutral-200 hover:bg-neutral-100 text-sm font-medium" asChild>
          <Link href={`/courses/python/${module}/lesson-3`}>
            <ArrowLeft className="mr-2 size-4" /> Previous Lesson
          </Link>
        </Button>
        <Button className="w-full sm:w-auto h-9 px-4 shadow-none rounded-md bg-black text-white hover:bg-neutral-800 text-sm font-medium" asChild>
          <Link href="/practice">
            Complete & Practice <Check className="ml-2 size-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
