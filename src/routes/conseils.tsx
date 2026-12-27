import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Instagram, Leaf } from "lucide-react";
import { PageHeader, Empty } from "@/components/common";
import { Button } from "@/components/ui/button";

type Article = { id: string; title: string; category: string; summary: string | null; body: string; hashtags: string[] | null; published_at: string | null };
const API_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const API_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const Route = createFileRoute("/conseils")({
  head: () => ({ meta: [{ title: "Conseils jardin — Seynatura" }, { name: "description", content: "Conseils pratiques pour prendre soin de vos plantes, publiés par Mission Plante." }] }),
  component: ConseilsPage,
});

function ConseilsPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    async function load() {
      if (!API_URL || !API_KEY) { setError("Le contenu n'est pas disponible pour le moment."); setLoading(false); return; }
      try {
        const response = await fetch(`${API_URL.replace(/\/$/, "")}/rest/v1/editorial_contents?select=id,title,category,summary,body,hashtags,published_at&status=eq.published&order=published_at.desc`, {
          headers: { apikey: API_KEY, Authorization: `Bearer ${API_KEY}` }, cache: "no-store",
        });
        if (!response.ok) throw new Error("Impossible de charger les conseils.");
        const rows = await response.json() as Article[];
        if (active) setArticles(rows);
      } catch (e) { if (active) setError(e instanceof Error ? e.message : "Erreur de chargement."); }
      finally { if (active) setLoading(false); }
    }
    void load();
    return () => { active = false; };
  }, []);
  return <>
    <PageHeader title="Conseils jardin" subtitle="Des conseils pratiques pour cultiver le vivant, au fil des saisons." />
    <div className="mb-5 flex items-center gap-3 rounded-2xl bg-forest p-4 text-white">
      <Leaf className="size-7 shrink-0 text-accent" />
      <div><p className="font-semibold">Mission Plante × Seynatura</p><p className="text-sm text-white/80">Les publications Instagram retrouvent aussi leur place ici, dans votre application.</p></div>
    </div>
    {loading && <p className="py-8 text-center text-sm text-muted-foreground">Chargement des conseils…</p>}
    {error && <p role="alert" className="rounded-xl border border-destructive/30 p-4 text-sm text-destructive">{error}</p>}
    {!loading && !error && articles.length === 0 && <Empty>Les prochains conseils arrivent bientôt.</Empty>}
    <div className="space-y-4">{articles.map((article) => {
      const isOpen = expanded === article.id;
      return <article key={article.id} className="overflow-hidden rounded-2xl border bg-card shadow-soft"><div className="p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"><span className="rounded-full bg-secondary px-3 py-1 font-medium">{article.category}</span>{article.published_at && <time dateTime={article.published_at}>{new Date(article.published_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</time>}</div>
        <h2 className="font-serif text-2xl font-semibold text-primary">{article.title}</h2>
        {article.summary && <p className="mt-2 text-sm text-muted-foreground">{article.summary}</p>}
        {isOpen && <div className="mt-4 whitespace-pre-line text-sm leading-7">{article.body}</div>}
        {article.hashtags?.length ? <p className="mt-3 text-xs text-primary">{article.hashtags.join(" ")}</p> : null}
        <Button className="mt-4" size="sm" variant="outline" onClick={() => setExpanded(isOpen ? null : article.id)}>{isOpen ? <><ChevronUp className="mr-1 size-4" /> Réduire</> : <><ChevronDown className="mr-1 size-4" /> Lire le conseil</>}</Button>
      </div></article>;
    })}</div>
    <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground"><Instagram className="size-4" /> Contenus issus de Mission Plante et enrichis pour Seynatura.</p>
  </>;
}
