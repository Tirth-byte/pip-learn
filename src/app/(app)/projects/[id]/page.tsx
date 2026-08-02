import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Code2, ExternalLink, Lightbulb } from "lucide-react";

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto pb-20">
      <div className="border-b border-neutral-100 pb-4 mt-4">
        <Link href="/projects" className="text-sm font-medium text-neutral-500 hover:text-neutral-900 flex items-center mb-6 w-fit transition-colors">
          <ArrowLeft className="mr-1.5 size-4" /> Back to Projects
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mb-2">Task Tracker CLI</h1>
        <p className="text-neutral-500 text-base leading-relaxed max-w-2xl">
          Build a command line application to manage tasks, utilizing JSON for storage. This project will test your understanding of Python basics, file I/O, and argument parsing.
        </p>
      </div>

      <div className="flex gap-3 border-b border-neutral-100 pb-6">
        <Button className="shadow-none rounded-md bg-black text-white hover:bg-neutral-800 h-9 px-4 text-sm font-medium">
          <Code2 className="mr-2 size-4" /> Start Project
        </Button>
        <Button variant="outline" className="shadow-none rounded-md border-neutral-200 bg-white hover:bg-neutral-100 h-9 px-4 text-sm font-medium">
          <ExternalLink className="mr-2 size-4" /> View Solution
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-8 pt-2">
        <div className="md:col-span-2 space-y-10">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-neutral-900 mb-4">Requirements</h2>
            <ul className="space-y-4">
              <li className="flex gap-3 text-neutral-700">
                <CheckCircle2 className="size-5 text-neutral-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">The application should run from the command line using <code className="text-xs bg-neutral-100 px-1.5 py-0.5 rounded text-neutral-900 font-mono border border-neutral-200/60">python main.py</code>.</span>
              </li>
              <li className="flex gap-3 text-neutral-700">
                <CheckCircle2 className="size-5 text-neutral-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">Users can add a new task with a description.</span>
              </li>
              <li className="flex gap-3 text-neutral-700">
                <CheckCircle2 className="size-5 text-neutral-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">Users can list all tasks, or filter by status (done/todo).</span>
              </li>
              <li className="flex gap-3 text-neutral-700">
                <CheckCircle2 className="size-5 text-neutral-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">Tasks are persisted to a <code className="text-xs bg-neutral-100 px-1.5 py-0.5 rounded text-neutral-900 font-mono border border-neutral-200/60">tasks.json</code> file.</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-neutral-900 mb-4">Hints</h2>
            <div className="bg-[#F7F7F5] border border-neutral-200 p-5 rounded-md space-y-4 shadow-none">
              <div className="flex gap-3 text-neutral-700">
                <Lightbulb className="size-5 text-neutral-500 shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">Use the built-in <code className="text-xs bg-white border border-neutral-200 px-1.5 py-0.5 rounded text-neutral-900 font-mono">json</code> module to read and write to the file.</p>
              </div>
              <div className="flex gap-3 text-neutral-700">
                <Lightbulb className="size-5 text-neutral-500 shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">Use <code className="text-xs bg-white border border-neutral-200 px-1.5 py-0.5 rounded text-neutral-900 font-mono">sys.argv</code> or the <code className="text-xs bg-white border border-neutral-200 px-1.5 py-0.5 rounded text-neutral-900 font-mono">argparse</code> module to handle command line arguments.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 bg-[#F7F7F5] border border-neutral-200 p-5 rounded-md h-fit shadow-none">
          <div>
            <h3 className="text-xs font-medium text-neutral-500 mb-1">Difficulty</h3>
            <div className="text-neutral-900 text-sm">Beginner</div>
          </div>
          <div className="h-px bg-neutral-200"></div>
          <div>
            <h3 className="text-xs font-medium text-neutral-500 mb-2">Prerequisites</h3>
            <ul className="text-neutral-900 text-sm space-y-1.5">
              <li className="flex items-center gap-2"><span className="size-1 rounded-full bg-neutral-400"></span> Python Basics</li>
              <li className="flex items-center gap-2"><span className="size-1 rounded-full bg-neutral-400"></span> File I/O</li>
            </ul>
          </div>
          <div className="h-px bg-neutral-200"></div>
          <div>
            <h3 className="text-xs font-medium text-neutral-500 mb-1">Estimated Time</h3>
            <div className="text-neutral-900 text-sm">45 mins</div>
          </div>
        </div>
      </div>
    </div>
  );
}
