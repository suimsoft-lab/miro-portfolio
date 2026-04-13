import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/lib/data";

const contactItems = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/-/g, "")}`,
  },
  {
    label: "GitHub",
    value: "github.com/amirer21",
    href: profile.github,
  },
  {
    label: "Blog",
    value: "amirer21.github.io",
    href: profile.blog,
  },
  {
    label: "Notion Blog",
    value: "miro-next-notion-blog.vercel.app",
    href: profile.notionBlog,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
          <p className="text-muted-foreground">언제든지 연락주세요</p>
        </div>

        <div className="mx-auto max-w-md">
          <Card>
            <CardContent className="pt-6 space-y-4">
              {contactItems.map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground w-24 shrink-0">
                    {item.label}
                  </span>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm font-medium hover:underline truncate"
                  >
                    {item.value}
                  </a>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
