import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Heart, Share2, Sparkles, Image as ImageIcon, Link as LinkIcon } from "lucide-react";

const posts = [
  {
    id: 1,
    author: "Grace Hopper",
    avatar: "GH",
    role: "Senior Learner",
    content: "Just finished the Python Masterclass! The module on OOP finally clicked for me. Highly recommend building the Task Tracker CLI project right after.",
    likes: 24,
    comments: 5,
    time: "2 hours ago",
    liked: true
  },
  {
    id: 2,
    author: "Alan Turing",
    avatar: "AT",
    role: "Beginner",
    content: "How does memory management work in Python compared to C? The garbage collector is still a bit of a mystery to me. Anyone have good resources?",
    likes: 42,
    comments: 18,
    time: "5 hours ago",
    liked: false
  },
  {
    id: 3,
    author: "Ada Lovelace",
    avatar: "AL",
    role: "Pro",
    content: "Day 15 of my coding streak! 🔥 Small steps every day make a huge difference. Writing tests today using pytest. TDD is a game changer.",
    likes: 56,
    comments: 2,
    time: "1 day ago",
    liked: false
  }
];

export default function CommunityPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-2xl mx-auto pb-10">
      <div className="border-b border-neutral-100 pb-4 mt-4">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mb-1">Community</h1>
        <p className="text-neutral-500 text-sm">Share your progress, ask questions, and connect with peers.</p>
      </div>

      <div className="border border-neutral-200 rounded-md p-4 bg-white shadow-none mb-8 focus-within:border-neutral-300 transition-colors">
        <div className="flex gap-4">
          <Avatar className="size-8 rounded">
            <AvatarFallback className="bg-neutral-100 text-neutral-700 font-medium text-xs rounded">Me</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <Textarea placeholder="Share a tip, ask a question, or celebrate a win..." className="border-0 shadow-none focus-visible:ring-0 resize-none px-0 py-1.5 bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 min-h-[60px]" />
            <div className="flex justify-between items-center mt-2 border-t border-neutral-100 pt-2">
              <div className="flex items-center gap-1 text-neutral-400">
                <button className="p-1.5 hover:bg-neutral-100 rounded transition-colors hover:text-neutral-900"><ImageIcon className="size-4" /></button>
                <button className="p-1.5 hover:bg-neutral-100 rounded transition-colors hover:text-neutral-900"><LinkIcon className="size-4" /></button>
                <button className="p-1.5 hover:bg-neutral-100 rounded transition-colors hover:text-neutral-900"><Sparkles className="size-4" /></button>
              </div>
              <Button size="sm" className="h-8 px-4 bg-black hover:bg-neutral-800 text-white shadow-none text-xs font-medium rounded-md">Post</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {posts.map(post => (
          <div key={post.id} className="border border-neutral-200 rounded-md p-5 bg-white shadow-none transition-colors hover:bg-neutral-50/50">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar className="size-8 rounded">
                  <AvatarFallback className="bg-[#F7F7F5] text-neutral-700 font-medium text-xs rounded">{post.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-neutral-900 text-sm">{post.author}</span>
                    <span className="text-[10px] bg-[#F7F7F5] text-neutral-600 px-1.5 py-0 border border-neutral-200/60 rounded">{post.role}</span>
                  </div>
                  <div className="text-[11px] text-neutral-500 mt-0.5">{post.time}</div>
                </div>
              </div>
            </div>
            
            <p className="text-neutral-800 text-sm leading-relaxed mb-4">
              {post.content}
            </p>
            
            <div className="flex items-center gap-4 pt-1">
              <button className={`flex items-center gap-1.5 text-xs transition-colors group ${post.liked ? 'text-rose-600' : 'text-neutral-500 hover:text-neutral-900'}`}>
                <Heart className={`size-4 ${post.liked ? 'fill-rose-600' : 'group-hover:text-rose-600'}`} /> {post.likes}
              </button>
              <button className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 transition-colors">
                <MessageSquare className="size-4" /> {post.comments}
              </button>
              <button className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 transition-colors ml-auto">
                <Share2 className="size-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
