import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Check, Save } from "lucide-react";
import Link from "next/link";

export default function SandboxPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] animate-in fade-in duration-300 max-w-7xl mx-auto w-full pb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4 border-b border-neutral-100 pb-4 mt-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 mb-1">Two Sum</h1>
          <p className="text-sm text-neutral-500">Find two numbers that add up to target.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 px-3 border-neutral-200 hover:bg-neutral-100 shadow-none text-xs font-medium rounded text-neutral-700">
            <RotateCcw className="mr-1.5 size-3" /> Reset
          </Button>
          <Button variant="outline" size="sm" className="h-8 px-3 border-neutral-200 hover:bg-neutral-100 shadow-none text-xs font-medium rounded text-neutral-700">
            <Save className="mr-1.5 size-3" /> Save
          </Button>
          <Button variant="outline" size="sm" className="h-8 px-3 border-neutral-200 shadow-none text-xs font-medium rounded hover:bg-neutral-100 transition-colors text-neutral-700">
            <Play className="mr-1.5 size-3" /> Run Code
          </Button>
          <Button size="sm" className="h-8 px-4 shadow-none bg-black text-white hover:bg-neutral-800 text-xs font-medium rounded transition-colors" asChild>
             <Link href="/practice">Submit <Check className="ml-1.5 size-3" /></Link>
          </Button>
        </div>
      </div>

      <div className="flex-1 grid md:grid-cols-2 gap-4 min-h-0">
        <div className="flex flex-col border border-neutral-200 rounded-md overflow-hidden bg-white shadow-none">
          <div className="h-9 border-b border-neutral-200 bg-[#F7F7F5] flex items-center px-4 text-xs font-medium text-neutral-600">
            solution.py
          </div>
          <div className="flex-1 p-5 font-mono text-[13px] leading-relaxed overflow-auto text-neutral-800">
            <div className="text-neutral-400 mb-1"># Write your solution here</div>
            <div><span className="font-semibold">def</span> <span className="font-medium">two_sum</span>(nums, target):</div>
            <div className="pl-6 text-neutral-400 italic mt-1">pass</div>
          </div>
        </div>

        <div className="flex flex-col border border-neutral-200 rounded-md overflow-hidden bg-white shadow-none">
          <div className="h-9 border-b border-neutral-200 bg-[#F7F7F5] flex items-center px-4 text-xs font-medium text-neutral-600">
            Output / Tests
          </div>
          <div className="flex-1 p-5 font-mono text-[13px] overflow-auto space-y-6">
            <div>
              <div className="text-xs font-medium text-neutral-500 mb-2">Test Case 1</div>
              <div className="bg-[#F7F7F5] p-3 rounded border border-neutral-200 space-y-2 text-neutral-700 leading-relaxed shadow-none">
                <div><span className="font-semibold text-neutral-900">Input:</span> nums = [2,7,11,15], target = 9</div>
                <div><span className="font-semibold text-neutral-900">Expected:</span> [0,1]</div>
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-neutral-500 mb-2">Console</div>
              <div className="bg-[#F7F7F5] text-neutral-600 p-3 rounded border border-neutral-200 leading-relaxed shadow-none">
                &gt; Ready to run code...
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
