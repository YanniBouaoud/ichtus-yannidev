import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, BookOpen } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

// Typage articles wp
type Post = {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  link: string;
  categories: number[];
  _embedded?: any;
};

// Typage catégories wp
type Category = {
  id: number;
  name: string;
};

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<number | "all">(
    "all",
  );
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

  useEffect(() => {
    // Récupère les articles
    fetch("https://www.ichtus-it.com/wp-json/wp/v2/posts?_embed")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error("Erreur API WP posts:", err));

    // Récupère les catégories
    fetch("https://www.ichtus-it.com/wp-json/wp/v2/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Erreur API WP categories:", err))
      .finally(() => setLoading(false));
  }, []);
  const { t } = useLanguage();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-lg text-muted-foreground animate-pulse">
          {t("blog.loading")}
        </p>
      </div>
    );
  }

  // Filtrage
  const filteredPosts =
    selectedCategory === "all"
      ? posts
      : posts.filter((post) => post.categories.includes(selectedCategory));

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background animé */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -inset-10 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 py-20 text-center">
        <Badge
          variant="outline"
          className="mx-auto bg-primary/10 border-primary/50"
        >
          <Star className="h-3 w-3 mr-1" /> {t("blog.badge")}
        </Badge>
        <h1 className="text-4xl lg:text-6xl font-bold mt-4">
          {t("blog.title")}{" "}
          <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
            {t("blog.titleHighlight")}
          </span>
        </h1>
        <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
          {t("blog.subtitle")}
        </p>
      </section>

      {/* Barre de filtres */}
      <section className="relative z-10 py-6">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-3">
          <Badge
            variant={selectedCategory === "all" ? "default" : "outline"}
            className="cursor-pointer px-3 py-1"
            onClick={() => setSelectedCategory("all")}
          >
            {t("blog.all")}
          </Badge>
          {categories.map((cat) => (
            <Badge
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              className="cursor-pointer px-3 py-1"
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.name}
            </Badge>
          ))}
        </div>
      </section>

      {/* Barre filtre */}
      <section className="relative z-10 py-12">
        <div className="container mx-auto px-4 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <Card
              key={post.id}
              onClick={() =>
                setSelectedPost(selectedPost === post.id ? null : post.id)
              }
              className={`group bg-card/60 backdrop-blur-xl border border-primary/10 
                hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer 
                ${selectedPost === post.id ? "ring-2 ring-primary/50" : ""}`}
            >
              {/* Image */}
              {post._embedded?.["wp:featuredmedia"] && (
                <img
                  src={post._embedded["wp:featuredmedia"][0].source_url}
                  alt={post.title.rendered}
                  className="rounded-t-lg w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}

              <CardContent className="p-6 space-y-4">
                {/* Titre */}
                <h2
                  className="text-xl font-bold group-hover:text-primary transition-colors"
                  dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                />

                {/* Extrait */}
                <div
                  className="text-muted-foreground text-sm line-clamp-3"
                  dangerouslySetInnerHTML={{ __html: post.excerpt?.rendered }}
                />

                {/* Bouton affiché seulement si la carte est ouverte */}
                {selectedPost === post.id && (
                  <a href={post.link} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary transition-all group mt-4">
                      <BookOpen className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                      {t("blog.readArticle")}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
