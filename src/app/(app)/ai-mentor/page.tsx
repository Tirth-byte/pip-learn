import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, Sparkles } from "lucide-react";

export default function AIMentorPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] animate-in fade-in duration-300 max-w-4xl mx-auto w-full pb-10">
      <div className="mb-4 border-b border-neutral-100 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="size-5 text-neutral-700" />
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">AI Mentor</h1>
        </div>
        <p className="text-neutral-500 text-sm">Stuck on a problem? Ask your AI mentor for hints and guidance.</p>
      </div>

      <div className="flex-1 bg-white flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-y-auto py-6 space-y-6 pb-32">
          <div className="flex gap-4 items-start">
            <Avatar className="size-8 rounded">
              <AvatarFallback className="bg-neutral-100 text-neutral-600 rounded"><Bot className="size-4" /></AvatarFallback>
            </Avatar>
            <div className="max-w-2xl mt-1">
              <p className="text-sm text-neutral-900 leading-relaxed">
                Hi John! I'm your AI mentor. I can help you understand concepts, review your code, or give you hints when you're stuck. What would you like to learn today?
              </p>
            </div>
          </div>
          
          <div className="flex gap-4 items-start">
            <Avatar className="size-8 rounded">
              <AvatarFallback className="bg-neutral-900 text-white font-medium text-xs rounded">JD</AvatarFallback>
            </Avatar>
            <div className="max-w-2xl mt-1">
              <p className="text-sm leading-relaxed text-neutral-900">
                Can you explain what a dictionary is in Python? I'm having trouble understanding how it differs from a list.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <Avatar className="size-8 rounded">
              <AvatarFallback className="bg-neutral-100 text-neutral-600 rounded"><Bot className="size-4" /></AvatarFallback>
            </Avatar>
            <div className="max-w-2xl mt-1 space-y-4">
              <p className="text-sm text-neutral-900 leading-relaxed">
                Of course! A dictionary in Python is like a real-world dictionary. Instead of looking up words to find their definitions, you look up <strong>keys</strong> to find their <strong>values</strong>.
              </p>
              <p className="text-sm text-neutral-900 leading-relaxed">
                Unlike lists, which are ordered by an index (0, 1, 2...), dictionaries are unordered and accessed via their unique keys.
              </p>
              <div className="bg-[#F7F7F5] border border-neutral-200 rounded p-4 font-mono text-xs text-neutral-800 leading-relaxed">
                <span className="text-neutral-400"># List: Accessed by index</span><br/>
                my_list = [<span className="text-neutral-600">"apple"</span>, <span className="text-neutral-600">"banana"</span>]<br/>
                <span className="text-neutral-800 font-semibold">print</span>(my_list[<span className="text-neutral-600">0</span>])  <span className="text-neutral-400"># prints "apple"</span><br/>
                <br/>
                <span className="text-neutral-400"># Dictionary: Accessed by key</span><br/>
                my_dict = {"{"}<span className="text-neutral-600">"fruit"</span>: <span className="text-neutral-600">"apple"</span>, <span className="text-neutral-600">"color"</span>: <span className="text-neutral-600">"red"</span>{"}"}<br/>
                <span className="text-neutral-800 font-semibold">print</span>(my_dict[<span className="text-neutral-600">"fruit"</span>])  <span className="text-neutral-400"># prints "apple"</span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 py-4 bg-gradient-to-t from-white via-white to-transparent pt-12">
          <div className="flex items-center max-w-3xl mx-auto relative bg-white border border-neutral-200 rounded-md shadow-sm focus-within:border-neutral-400 focus-within:ring-1 focus-within:ring-neutral-200 transition-all p-1">
            <Input 
              placeholder="Message AI Mentor..." 
              className="border-0 shadow-none focus-visible:ring-0 px-3 font-medium text-sm h-10"
            />
            <Button size="icon" className="size-8 shrink-0 bg-neutral-900 hover:bg-black text-white rounded">
              <Send className="size-3.5" />
            </Button>
          </div>
          <div className="text-center mt-2">
            <span className="text-[11px] font-medium text-neutral-400">AI can make mistakes. Verify important information.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
