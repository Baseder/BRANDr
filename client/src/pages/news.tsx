import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Newspaper, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-8 hover:bg-muted no-default-hover-elevate">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>

          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-primary/10 flex items-center justify-center mb-8 rounded-sm">
              <Newspaper className="w-10 h-10 text-primary" />
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-black tracking-tight mb-6">
              Articles & <span className="text-primary">News</span>
            </h1>
            <div className="flex items-center gap-2 px-4 py-2 bg-purple-600/10 border border-purple-600/20 rounded-sm mb-8">
              <Clock className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-bold uppercase tracking-wider text-purple-400">Coming Soon</span>
            </div>
            <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
              We are currently curating a selection of high-end technical articles and industry news. 
              Our editorial team is preparing deep dives into structural integrity and algorithmic performance.
            </p>
            <p className="mt-8 text-2xl font-display font-bold text-foreground">
              ...
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
