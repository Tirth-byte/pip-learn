import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BookOpen, Flame, Play, Target, Clock, Zap, ChevronRight } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl">
      <div className="border-b border-neutral-100 pb-4 mt-4">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mb-1 flex items-center gap-2">
          Welcome back, Ada
        </h1>
        <p className="text-neutral-500 text-sm">Here is what's happening with your learning progress today.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {/* Streak Card */}
        <Card className="border-neutral-200 shadow-none bg-white rounded-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-neutral-500">Daily Streak</CardTitle>
            <div className="size-6 bg-[#F7F7F5] rounded flex items-center justify-center border border-neutral-200">
              <span className="text-xs grayscale opacity-80">🔥</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-neutral-900 tracking-tight">12 <span className="text-sm text-neutral-400 font-normal">days</span></div>
            <p className="text-xs text-neutral-500 mt-2 flex items-center gap-1.5">
              <span className="inline-block size-1.5 rounded-full bg-neutral-300"></span> Keep it up! 3 days to new badge.
            </p>
          </CardContent>
        </Card>
        
        {/* Modules Card */}
        <Card className="border-neutral-200 shadow-none bg-white rounded-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-neutral-500">Modules Completed</CardTitle>
            <div className="size-6 bg-[#F7F7F5] rounded flex items-center justify-center border border-neutral-200">
              <BookOpen className="size-3 text-neutral-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-neutral-900 tracking-tight">4 <span className="text-sm text-neutral-400 font-normal">/ 15</span></div>
            <p className="text-xs text-neutral-500 mt-2 flex items-center gap-1.5">
              <span className="inline-block size-1.5 rounded-full bg-neutral-300"></span> On track for your weekly goal.
            </p>
          </CardContent>
        </Card>
        
        {/* XP Card */}
        <Card className="border-neutral-200 shadow-none bg-white rounded-md overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-neutral-500">Total XP</CardTitle>
            <div className="size-6 bg-[#F7F7F5] rounded flex items-center justify-center border border-neutral-200">
              <span className="text-xs grayscale opacity-80">⚡</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-neutral-900 tracking-tight">2,450</div>
            <p className="text-xs text-neutral-500 mt-2 flex items-center gap-1.5">
              <span className="inline-block size-1.5 rounded-full bg-neutral-300"></span> Top 15% this week.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-2 pt-4">
          <h2 className="text-lg font-semibold tracking-tight text-neutral-900">Continue Learning</h2>
          <Link href="/courses/python" className="text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors flex items-center">
            View Syllabus <ChevronRight className="size-4 ml-0.5" />
          </Link>
        </div>
        
        <Card className="border-neutral-200 shadow-none overflow-hidden bg-white group rounded-md">
          <div className="flex flex-col sm:flex-row items-stretch justify-between p-0">
            <div className="p-5 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-1.5 py-0.5 bg-[#F7F7F5] text-[10px] font-medium rounded text-neutral-600 border border-neutral-200/60">Python Basics</span>
                <span className="text-xs text-neutral-500 flex items-center"><Clock className="size-3 mr-1 inline" strokeWidth={1.5}/> 15 mins left</span>
              </div>
              <h3 className="font-semibold text-base text-neutral-900 tracking-tight group-hover:text-neutral-700 transition-colors">Control Flow & Loops</h3>
              <p className="text-sm text-neutral-500 mt-1 max-w-xl leading-relaxed">Master the logic of Python by learning how to control execution flow using if statements, for loops, and while loops.</p>
            </div>
            
            <div className="w-full sm:w-72 p-5 bg-[#F7F7F5] sm:border-l border-neutral-200 flex flex-col justify-center">
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-medium text-neutral-500">
                  <span>65% Completed</span>
                  <span>4/6 Lessons</span>
                </div>
                <Progress value={65} className="h-1.5 bg-neutral-200" />
                <Button className="w-full shadow-none mt-2 bg-black hover:bg-neutral-800 text-white text-sm font-medium rounded-md h-8" asChild>
                  <Link href="/courses/python/control-flow/lesson-5">
                    <Play className="mr-2 size-3.5 fill-current" /> Resume Module
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Empty State Example for Projects or Activity */}
      <div className="space-y-4 pt-6">
        <div className="border-b border-neutral-100 pb-2">
          <h2 className="text-lg font-semibold tracking-tight text-neutral-900">Recent Activity</h2>
        </div>
        <div className="border border-neutral-200 rounded-md p-10 flex flex-col items-center justify-center text-center bg-[#F7F7F5]">
          <div className="size-10 bg-white rounded-md border border-neutral-200 shadow-none flex items-center justify-center mb-3">
            <span className="text-lg grayscale opacity-80">🌱</span>
          </div>
          <h3 className="text-sm font-semibold text-neutral-900 mb-1">No recent activity</h3>
          <p className="text-sm text-neutral-500 max-w-sm mb-4">You haven't completed any lessons or projects this week. Start learning to see your activity here.</p>
          <Button variant="outline" className="shadow-none border-neutral-200 hover:bg-neutral-100 bg-white rounded-md h-8 px-4 text-xs font-medium" asChild>
            <Link href="/courses">Explore Courses</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
