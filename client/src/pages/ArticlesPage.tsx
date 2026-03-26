import { Link } from "wouter";
import { Clock, ChevronRight, BookOpen, Tag } from "lucide-react";
import { articles, articleCategories } from "@/data/articles";

export default function ArticlesPage() {
  return (
    <div>
      <title>Kombi Makaleleri - Bakım, Arıza ve Tasarruf Rehberleri | KombiServisi34</title>
      <meta name="description" content="Kombi bakımı, arıza tespiti, enerji tasarrufu ve doğalgaz güvenliği hakkında uzman rehberleri. KombiServisi34 makale arşivi." />
      <meta property="og:title" content="Kombi Makaleleri - Bakım ve Arıza Rehberleri" />
      <meta property="og:description" content="Kombi bakımı, arıza tespiti, enerji tasarrufu ve doğalgaz güvenliği hakkında uzman rehberleri." />
      <link rel="canonical" href="https://kombiservisi34.com/makaleler" />

      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-orange-950 text-white py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/30 rounded-full px-4 py-1.5 text-orange-300 text-sm font-medium mb-5">
            <BookOpen className="w-4 h-4" />
            Bilgi Merkezi
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Kombi <span className="text-orange-400">Makaleleri</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Kombi bakımı, arıza tespiti, enerji tasarrufu ve doğalgaz güvenliği hakkında uzman rehberleri.
          </p>
        </div>
      </section>

      <section className="bg-orange-50 border-b border-orange-100 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/"><span className="hover:text-orange-600 cursor-pointer">Anasayfa</span></Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-orange-600 font-medium">Makaleler</span>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-10">
            <span className="bg-orange-500 text-white text-sm font-medium px-4 py-1.5 rounded-full cursor-pointer">
              Tümü
            </span>
            {articleCategories.map(cat => (
              <span key={cat} className="bg-gray-100 text-gray-600 text-sm font-medium px-4 py-1.5 rounded-full hover:bg-orange-50 hover:text-orange-600 cursor-pointer transition-colors">
                {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map(article => (
              <Link href={`/makale/${article.slug}`} key={article.slug} data-testid={`link-article-${article.slug}`}>
                <article className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md hover:border-orange-200 transition-all cursor-pointer h-full flex flex-col">
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 flex items-center justify-center">
                    <BookOpen className="w-10 h-10 text-orange-400" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 bg-orange-50 border border-orange-100 rounded-full px-3 py-1">
                        <Tag className="w-3 h-3" />
                        {article.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="w-3 h-3" />
                        {article.readTime} dk okuma
                      </span>
                    </div>
                    <h2 className="font-bold text-gray-900 text-base mb-2 leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed flex-1">
                      {article.summary}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-orange-500 text-sm font-medium">
                      Devamını Oku <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
