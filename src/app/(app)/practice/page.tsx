import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Search, CheckCircle2, Circle } from "lucide-react";
import { Input } from "@/components/ui/input";

const problems = [
  { id: "1", title: "Two Sum", difficulty: "Easy", category: "Arrays", status: "Solved" },
  { id: "2", title: "Reverse Linked List", difficulty: "Easy", category: "Linked Lists", status: "Unsolved" },
  { id: "3", title: "Valid Parentheses", difficulty: "Medium", category: "Stacks", status: "Unsolved" },
  { id: "4", title: "Merge K Sorted Lists", difficulty: "Hard", category: "Heaps", status: "Unsolved" },
  { id: "5", title: "Binary Tree Level Order Traversal", difficulty: "Medium", category: "Trees", status: "Solved" },
];

export default function PracticePage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl mx-auto pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-neutral-100 pb-4 mt-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mb-1 flex items-center gap-2">
            Practice
          </h1>
          <p className="text-neutral-500 text-sm">Hone your skills with algorithmic problems and coding challenges.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
            <Input placeholder="Search problems..." className="pl-9 bg-[#F7F7F5] hover:bg-neutral-50 border-neutral-200 shadow-none focus-visible:ring-neutral-200 h-9 transition-colors rounded-md text-sm" />
          </div>
          <Button variant="outline" className="shadow-none border-neutral-200 h-9 px-4 hover:bg-neutral-100 font-medium text-sm rounded-md text-neutral-700">Filter</Button>
        </div>
      </div>

      <div className="border border-neutral-200 rounded-md overflow-hidden bg-white shadow-none">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#F7F7F5] hover:bg-[#F7F7F5] border-b border-neutral-200">
              <TableHead className="w-[80px] text-sm font-medium text-neutral-700 h-10 pl-6">Status</TableHead>
              <TableHead className="text-sm font-medium text-neutral-700 h-10">Title</TableHead>
              <TableHead className="text-sm font-medium text-neutral-700 h-10">Category</TableHead>
              <TableHead className="text-sm font-medium text-neutral-700 h-10">Difficulty</TableHead>
              <TableHead className="text-right text-sm font-medium text-neutral-700 h-10 pr-6">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {problems.map((problem) => (
              <TableRow key={problem.id} className="hover:bg-neutral-50 transition-colors border-b border-neutral-100 last:border-0 group">
                <TableCell className="pl-6 py-3">
                  {problem.status === "Solved" ? (
                    <CheckCircle2 className="size-4 text-neutral-900" />
                  ) : (
                    <Circle className="size-4 text-neutral-300" />
                  )}
                </TableCell>
                <TableCell className="font-medium text-sm text-neutral-900 group-hover:text-neutral-700 transition-colors py-3">{problem.title}</TableCell>
                <TableCell className="py-3">
                  <Badge variant="secondary" className="bg-[#F7F7F5] text-neutral-600 shadow-none font-medium text-[10px] px-1.5 py-0 rounded border border-neutral-200/60">
                    {problem.category}
                  </Badge>
                </TableCell>
                <TableCell className="py-3">
                  <span className={`text-xs font-medium ${
                    problem.difficulty === "Easy" ? "text-neutral-500" :
                    problem.difficulty === "Medium" ? "text-neutral-700" :
                    "text-neutral-900"
                  }`}>
                    {problem.difficulty}
                  </span>
                </TableCell>
                <TableCell className="text-right pr-6 py-3">
                  <Button variant="outline" size="sm" className="shadow-none border-neutral-200 hover:bg-neutral-100 h-7 px-3 text-xs font-medium rounded text-neutral-700" asChild>
                    <Link href={`/sandbox`}>Solve</Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
