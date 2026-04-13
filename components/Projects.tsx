import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-muted/30">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
          <p className="text-muted-foreground">주요 프로젝트</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Card key={i} className="flex flex-col">
              <CardHeader className="pb-3">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">{project.company} · {project.period}</p>
                  <CardTitle className="text-base leading-snug">{project.title}</CardTitle>
                </div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {project.tech.map((t) => (
                    <Badge key={t} variant="outline" className="text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider">주요 작업</p>
                  <ul className="space-y-1">
                    {project.highlights.map((h, j) => (
                      <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="shrink-0 text-foreground">·</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md bg-muted px-3 py-2">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider">성과</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.results.map((r, j) => (
                      <Badge key={j} className="text-xs">
                        {r}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
