import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Clock, BarChart, BookOpen, Code, Database, Globe, Network } from "lucide-react";

const courses = [
  {
    id: "python",
    title: "Python Masterclass",
    description: "From variables to advanced data structures and OOP. The most comprehensive guide to Python.",
    level: "Beginner",
    duration: "40 hours",
    modules: 15,
    tags: ["Core", "Backend"],
    icon: Code,
  },
  {
    id: "data-science",
    title: "Data Science with Pandas",
    description: "Learn how to manipulate and analyze data using Pandas, NumPy, and Matplotlib.",
    level: "Intermediate",
    duration: "25 hours",
    modules: 8,
    tags: ["Data", "Analysis"],
    icon: Database,
  },
  {
    id: "django",
    title: "Web Dev with Django",
    description: "Build robust, scalable web applications using the Django framework.",
    level: "Intermediate",
    duration: "30 hours",
    modules: 12,
    tags: ["Web", "Backend"],
    icon: Globe,
  },
  {
    id: "algorithms",
    title: "Data Structures & Algorithms",
    description: "Prepare for coding interviews with a deep dive into essential CS concepts.",
    level: "Advanced",
    duration: "50 hours",
    modules: 20,
    tags: ["Interview", "CS Core"],
    icon: Network,
  }
];

export default function CourseLibraryPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl">
      <div className="border-b border-neutral-100 pb-4 mt-4">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mb-1 flex items-center gap-2">
          Course Library
        </h1>
        <p className="text-neutral-500 text-sm">Explore our comprehensive curriculum and start your next learning journey.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {courses.map((course) => {
          const Icon = course.icon;
          return (
            <Card key={course.id} className="shadow-none border border-neutral-200 flex flex-col hover:bg-[#F7F7F5] transition-colors duration-200 rounded-md overflow-hidden bg-white">
              <Link href={`/courses/${course.id}`} className="flex flex-col h-full cursor-pointer p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="size-8 rounded flex items-center justify-center border border-neutral-200 bg-[#F7F7F5]">
                    <Icon className="size-4 text-neutral-700" strokeWidth={1.5} />
                  </div>
                  <div className="flex gap-1.5">
                    {course.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-[#F7F7F5] text-neutral-600 shadow-none font-medium text-[10px] px-1.5 py-0 border border-neutral-200/60 rounded">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <CardTitle className="text-base font-semibold text-neutral-900 mb-1.5">{course.title}</CardTitle>
                <p className="text-neutral-500 text-sm leading-relaxed mb-4">{course.description}</p>
                
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-neutral-500 mt-auto pt-4 border-t border-neutral-100">
                  <div className="flex items-center gap-1.5">
                    <BarChart className="size-3.5 text-neutral-400" strokeWidth={1.5} /> {course.level}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="size-3.5 text-neutral-400" strokeWidth={1.5} /> {course.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="size-3.5 text-neutral-400" strokeWidth={1.5} /> {course.modules} Modules
                  </div>
                </div>
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
