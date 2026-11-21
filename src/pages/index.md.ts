import type { APIRoute } from "astro";

export const GET: APIRoute = async () => {
  const markdownContent = `# Gunaseelan (@gunaseelan_dev)

Backend and DevOps engineer building payment, trading and real-time systems in TypeScript, Node.js and Kubernetes.

## Navigation

- [Recent Posts](/posts.md)
- [Archives](/archives.md)
- [RSS Feed](/rss.xml)

## Links

- Twitter: [@gunaseelan_dev](https://x.com/0xgunaseelan)
- GitHub: [@gunaseelan25](https://github.com/gunaseelan25)
- LinkedIn: [gunaseelan-dev](https://linkedin.com/in/gunaseelan25)
- Email: gunaon2509@gmail.com

---

*This is the markdown-only version of gunaseelan.dev. Visit [gunaseelan.dev](https://gunaseelan.dev) for the full experience.*`;

  return new Response(markdownContent, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
