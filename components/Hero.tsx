import { buttonVariants } from "@/components/ui/button";
import { profile, summary } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-16 text-center">
      <div className="max-w-2xl space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
            Backend / Platform Engineer
          </p>
          <h1 className="text-5xl font-bold tracking-tight">
            {profile.name}
          </h1>
          <p className="text-lg text-muted-foreground">{profile.title} · {profile.years}</p>
        </div>

        <p className="leading-relaxed text-muted-foreground">{summary}</p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a href="#projects" className={cn(buttonVariants({ variant: "default", size: "lg" }))}>
            프로젝트 보기
          </a>
          <a href="#contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
            연락하기
          </a>
          <a
            href={profile.notionBlog}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
          >
            블로그 방문
          </a>
        </div>
      </div>
    </section>
  );
}
