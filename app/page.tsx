

import { Button } from "@/components/ui/button";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/constants/blog";
import Link from 'next/link';



export default function BlogPage() {
  console.log(BLOG_POSTS);

  return (
    <main className="container mx-auto px-6 py-7">
      <h1 className="text-3xl font-bold mb-6">Blog</h1>

      {/* Filter Category */}
      <div className="mt-6 mb-4 flex gap-3 flex-wrap">
        <Link href="/blog">
          <Button variant="outline">All Posts</Button>
        </Link>

        {BLOG_CATEGORIES.map((category) => (
          <Link key={category.slug} href={`/blog/category/${category.slug}`}>
            <Button variant="outline">{category.name}</Button>
          </Link>
        ))}
      </div>
    </main>
  );
}
