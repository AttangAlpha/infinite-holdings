import { useBlogPosts } from "../../hooks/useBlogPosts";
import BlogHero from "../../components/Blog/BlogHero/BlogHero";
import BlogPostList from "../../components/Blog/BlogPostList/BlogPostList";
import BlogNewsletter from "../../components/Blog/BlogNewsletter/BlogNewsletter";

export default function Blog({ navigate }) {
  const { featured, rest, loading, error } = useBlogPosts();

  return (
    <div className="page">
      <BlogHero featured={featured} loading={loading} error={error} navigate={navigate} />
      <BlogPostList posts={rest} loading={loading} error={error} navigate={navigate} />
      <BlogNewsletter />
    </div>
  );
}