import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Users, CheckCircle2, ChevronRight, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)] animate-in fade-in duration-700">
      
      {/* Hero Section */}
      <section className="px-6 pt-24 pb-32 text-center max-w-5xl mx-auto w-full relative">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-600 bg-neutral-50 rounded mb-8 border border-neutral-200">
          <span className="flex h-1.5 w-1.5 rounded-full bg-neutral-900 animate-pulse"></span>
          PipLearn 2.0 is live
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-neutral-900 leading-[1.1]">
          Master Python. <br className="hidden md:block" /> 
          <span className="text-neutral-400">Without the noise.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-500 mb-12 max-w-2xl mx-auto leading-relaxed">
          A calm, distraction-free environment to learn programming, practice algorithms, and build real-world projects. Designed for deep work.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="h-12 px-8 text-[15px] shadow-none bg-black hover:bg-neutral-800 text-white transition-all rounded">
            <Link href="/signup">
              Start Learning <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-8 text-[15px] border-neutral-200 hover:bg-neutral-100 shadow-none transition-all rounded">
            <Link href="/courses">
              Explore Curriculum
            </Link>
          </Button>
        </div>
      </section>

      {/* Product Preview Section */}
      <section className="px-6 pb-24 max-w-6xl mx-auto w-full">
        <div className="relative rounded border border-neutral-200 bg-white shadow-none p-2 md:p-4 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-10 bg-[#F7F7F5] border-b border-neutral-200 flex items-center px-4 gap-2">
            <div className="flex gap-1.5">
              <div className="size-3 rounded-full bg-neutral-200"></div>
              <div className="size-3 rounded-full bg-neutral-200"></div>
              <div className="size-3 rounded-full bg-neutral-200"></div>
            </div>
            <div className="mx-auto flex items-center gap-2 px-3 py-1 bg-white rounded border border-neutral-200 text-xs font-mono text-neutral-400 shadow-none">
              <Code2 className="size-3" /> main.py
            </div>
          </div>
          
          <div className="mt-10 bg-white border border-neutral-200 rounded p-6 md:p-8 overflow-x-auto text-sm md:text-base">
            <pre className="font-mono text-neutral-800 leading-relaxed">
              <code>
                <span className="text-neutral-500">def</span> <span className="text-neutral-900 font-semibold">generate_fibonacci</span>(n: <span className="text-neutral-500">int</span>) -&gt; <span className="text-neutral-500">list</span>:<br />
                {"  "}"""<span className="text-neutral-400 italic">Generates a Fibonacci sequence up to n terms.</span>"""<br />
                {"  "}<span className="text-neutral-500">if</span> n &lt;= <span className="text-neutral-900">0</span>:<br />
                {"    "}<span className="text-neutral-500">return</span> []<br />
                {"  "}<span className="text-neutral-500">elif</span> n == <span className="text-neutral-900">1</span>:<br />
                {"    "}<span className="text-neutral-500">return</span> [<span className="text-neutral-900">0</span>]<br />
                <br />
                {"  "}sequence = [<span className="text-neutral-900">0</span>, <span className="text-neutral-900">1</span>]<br />
                {"  "}<span className="text-neutral-500">while</span> <span className="text-neutral-500">len</span>(sequence) &lt; n:<br />
                {"    "}sequence.<span className="text-neutral-900 font-semibold">append</span>(sequence[-<span className="text-neutral-900">1</span>] + sequence[-<span className="text-neutral-900">2</span>])<br />
                {"  "}<span className="text-neutral-500">return</span> sequence<br />
              </code>
            </pre>
          </div>
          
          {/* Floating UI Card - Example */}
          <div className="hidden md:flex absolute -right-6 bottom-12 bg-white border border-neutral-200 shadow-none rounded p-4 items-center gap-4 animate-in slide-in-from-right-8 duration-1000">
            <div className="size-10 rounded bg-[#F7F7F5] flex items-center justify-center text-neutral-900 border border-neutral-200">
              <CheckCircle2 className="size-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-neutral-900">7 Day Streak!</p>
              <p className="text-xs text-neutral-500">You're making great progress.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="px-6 py-12 border-y border-neutral-100 bg-[#F7F7F5] text-center">
        <p className="text-sm font-semibold tracking-wider uppercase text-neutral-400 mb-8">Trusted by developers at</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale">
          {/* Simplified logos using basic typography for mockup purposes */}
          <div className="text-xl font-bold tracking-tighter">Acme Corp</div>
          <div className="text-xl font-bold tracking-tight flex items-center gap-1"><Zap className="size-5 fill-current"/> Bolt</div>
          <div className="text-xl font-bold">Globex</div>
          <div className="text-xl font-serif italic">Initech</div>
          <div className="text-xl font-medium tracking-widest">SOYUZ</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-24 max-w-5xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mb-4">Everything you need. Nothing you don't.</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto">We've stripped away the gamified noise so you can focus on what actually matters: writing code.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-5 p-8 border border-neutral-200 rounded bg-white shadow-none transition-all duration-300 group">
            <div className="size-12 bg-[#F7F7F5] border border-neutral-200 text-neutral-900 rounded flex items-center justify-center group-hover:scale-110 transition-transform">
              <BookOpen className="size-5" />
            </div>
            <h3 className="font-semibold text-lg text-neutral-900 tracking-tight">Structured Courses</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
              Follow a carefully crafted curriculum that takes you from variables to advanced object-oriented programming.
            </p>
          </div>
          <div className="space-y-5 p-8 border border-neutral-200 rounded bg-white shadow-none transition-all duration-300 group">
            <div className="size-12 bg-[#F7F7F5] border border-neutral-200 text-neutral-900 rounded flex items-center justify-center group-hover:scale-110 transition-transform">
              <Code2 className="size-5" />
            </div>
            <h3 className="font-semibold text-lg text-neutral-900 tracking-tight">Interactive Sandbox</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
              Write, execute, and test your code directly in the browser with our built-in minimal code editor.
            </p>
          </div>
          <div className="space-y-5 p-8 border border-neutral-200 rounded bg-white shadow-none transition-all duration-300 group">
            <div className="size-12 bg-[#F7F7F5] border border-neutral-200 text-neutral-900 rounded flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="size-5" />
            </div>
            <h3 className="font-semibold text-lg text-neutral-900 tracking-tight">Community Driven</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
              Learn alongside peers, review real code, and climb the leaderboard as you master new algorithms.
            </p>
          </div>
        </div>
      </section>
      
      {/* Footer CTA */}
      <section className="px-6 py-24 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mb-6">Ready to start coding?</h2>
        <Button asChild size="lg" className="h-12 px-8 text-[15px] shadow-none bg-black hover:bg-neutral-800 text-white rounded transition-all hover:-translate-y-0.5">
          <Link href="/signup">
            Create Free Account
          </Link>
        </Button>
      </section>

    </div>
  );
}
