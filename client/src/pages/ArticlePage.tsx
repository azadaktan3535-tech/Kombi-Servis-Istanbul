import { useParams } from "wouter";
import { Link } from "wouter";
import { Clock, ChevronRight, Tag, Phone, MessageCircle, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getArticleBySlug, articles } from "@/data/articles";
import NotFound from "@/pages/not-found";

function renderContent(content: string) {
  const lines = content.split("\n");
  const elements: JSX.Element[] = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      elements.push(<h2 key={key++} className="text-xl font-bold text-gray-900 mt-8 mb-3">{line.replace("## ", "")}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={key++} className="text-lg font-semibold text-gray-900 mt-6 mb-2">{line.replace("### ", "")}</h3>);
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      let j = i;
      while (j < lines.length && lines[j].startsWith("- ")) {
        items.push(lines[j].replace("- ", ""));
        j++;
      }
      elements.push(
        <ul key={key++} className="list-disc list-inside space-y-1 my-3 text-gray-600">
          {items.map((item, idx) => <li key={idx} dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />)}
        </ul>
      );
      i = j - 1;
    } else if (line.startsWith("| ")) {
      const tableLines: string[] = [];
      let j = i;
      while (j < lines.length && lines[j].startsWith("|")) {
        tableLines.push(lines[j]);
        j++;
      }
      const headers = tableLines[0].split("|").filter(c => c.trim()).map(c => c.trim());
      const rows = tableLines.slice(2).map(row => row.split("|").filter(c => c.trim()).map(c => c.trim()));
      elements.push(
        <div key={key++} className="overflow-x-auto my-4">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-orange-50">
                {headers.map((h, idx) => <th key={idx} className="border border-gray-200 px-4 py-2 text-left font-semibold text-gray-900">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  {row.map((cell, cidx) => <td key={cidx} className="border border-gray-200 px-4 py-2 text-gray-600">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      i = j - 1;
    } else if (line.startsWith("- [ ]")) {
      elements.push(<p key={key++} className="flex items-center gap-2 text-gray-600 my-1"><span className="w-4 h-4 border-2 border-gray-300 rounded inline-block flex-shrink-0" />{line.replace("- [ ] ", "")}</p>);
    } else if (line.trim() === "") {
      elements.push(<div key={key++} className="h-2" />);
    } else {
      const html = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      elements.push(<p key={key++} className="text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: html }} />);
    }
  }

  return elements;
}

export default function ArticlePage() {
  const params = useParams<{ slug: string }>();
  const article = getArticleBySlug(params.slug || "");

  if (!article) return <NotFound />;

  const pageUrl = `https://kombiservisi34.com/makale/${article.slug}`;
  const relatedArticles = articles.filter(a => a.slug !== article.slug && a.category === article.category).slice(0, 3);
  const otherArticles = relatedArticles.length < 2 ? articles.filter(a => a.slug !== article.slug).slice(0, 3) : relatedArticles;

  return (
    <div>
      <title>{`${article.title} | KombiServisi34`}</title>
      <meta name="description" content={article.metaDescription} />
      <meta name="keywords" content={article.keywords} />
      <meta property="og:title" content={article.title} />
      <meta property="og:description" content={article.metaDescription} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content="article" />
      <link rel="canonical" href={pageUrl} />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.title,
        "description": article.metaDescription,
        "url": pageUrl,
        "datePublished": article.publishDate,
        "publisher": {
          "@type": "Organization",
          "name": "KombiServisi34",
          "url": "https://kombiservisi34.com"
        }
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Anasayfa", "item": "https://kombiservisi34.com/" },
          { "@type": "ListItem", "position": 2, "name": "Makaleler", "item": "https://kombiservisi34.com/makaleler" },
          { "@type": "ListItem", "position": 3, "name": article.title, "item": pageUrl }
        ]
      })}</script>

      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-orange-950 text-white py-14">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-orange-300 bg-orange-500/20 border border-orange-400/30 rounded-full px-3 py-1">
              <Tag className="w-3 h-3" />
              {article.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Clock className="w-3 h-3" />
              {article.readTime} dk okuma
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            {article.title}
          </h1>
        </div>
      </section>

      <section className="bg-orange-50 border-b border-orange-100 py-4">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
            <Link href="/"><span className="hover:text-orange-600 cursor-pointer">Anasayfa</span></Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/makaleler"><span className="hover:text-orange-600 cursor-pointer">Makaleler</span></Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-orange-600 font-medium">{article.title}</span>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="prose max-w-none">
                {renderContent(article.content)}
              </div>
            </div>

            <div className="space-y-5">
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 text-lg mb-4">Hemen İletişime Geçin</h3>
                <div className="space-y-3">
                  <a href="tel:02122126726" className="flex items-center gap-3 bg-orange-500 text-white rounded-xl p-4 font-semibold hover:bg-orange-600 transition-colors" data-testid="link-article-phone">
                    <Phone className="w-5 h-5" />
                    <div>
                      <div className="text-xs opacity-80">Telefon ile Ara</div>
                      <div>0212 212 67 26</div>
                    </div>
                  </a>
                  <a href="https://wa.me/905323904547" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-green-500 text-white rounded-xl p-4 font-semibold hover:bg-green-600 transition-colors" data-testid="link-article-whatsapp">
                    <MessageCircle className="w-5 h-5" />
                    <div>
                      <div className="text-xs opacity-80">WhatsApp ile Yaz</div>
                      <div>0532 390 45 47</div>
                    </div>
                  </a>
                </div>
                <p className="text-xs text-gray-500 mt-3 text-center">7/24 Acil Servis Hattı</p>
              </div>

              {otherArticles.length > 0 && (
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                  <h3 className="font-bold text-gray-900 text-base mb-4 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-orange-500" />
                    İlgili Makaleler
                  </h3>
                  <div className="space-y-3">
                    {otherArticles.map(a => (
                      <Link href={`/makale/${a.slug}`} key={a.slug} data-testid={`link-related-${a.slug}`}>
                        <div className="group cursor-pointer">
                          <p className="text-sm font-medium text-gray-700 group-hover:text-orange-600 transition-colors leading-snug">{a.title}</p>
                          <span className="text-xs text-gray-400 flex items-center gap-1 mt-1"><Clock className="w-3 h-3" />{a.readTime} dk</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Kombi Sorununuz mu Var?</h2>
          <p className="text-orange-100 mb-6">İstanbul genelinde 7/24 profesyonel kombi servisi.</p>
          <a href="tel:02122126726" data-testid="link-article-cta-phone">
            <Button size="lg" className="bg-white text-orange-600 font-bold gap-2.5 border-0 text-base px-8">
              <Phone className="w-5 h-5" />
              0212 212 67 26
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
