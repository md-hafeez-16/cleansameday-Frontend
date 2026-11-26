/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";
import SeoHead from "../../components/SeoHead";
import PageHero from "../../components/layout/PageHero";
import PageShell from "../../components/layout/PageShell";
import { BASE_URL } from "../../constants";
import {
  formatBlogDate,
  getFeaturedImageAlt,
  getFeaturedImageUrl,
  truncateText,
} from "../../utils/blog";
import Reveal from "../../components/motion/Reveal";

const BlogCard = ({ post, featured = false }) => {
  const imageUrl = getFeaturedImageUrl(post.featuredImage);
  const imageAlt = getFeaturedImageAlt(post.featuredImage, post.title);
  const excerpt = truncateText(post.excerpt, featured ? 220 : 140);

  return (
    <article className="group h-full">
      <Link
        to={`/blog/${post.slug}`}
        onClick={() => window.scrollTo({ top: 0 })}
        className={`flex h-full flex-col ${featured ? "gap-8 md:grid md:grid-cols-2 md:items-center" : ""}`}
      >
        <div className="overflow-hidden rounded-2xl bg-surface">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={imageAlt}
              loading={featured ? "eager" : "lazy"}
              decoding="async"
              className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${
                featured ? "aspect-[16/10]" : "aspect-[16/10]"
              }`}
            />
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#ECECF6] px-8">
              <span className="text-center font-semibold text-primary/70">{post.title}</span>
            </div>
          )}
        </div>

        <div className={`flex flex-1 flex-col ${featured ? "" : "pt-5"}`}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
            {featured && <span className="font-semibold text-secondary">Latest article</span>}
            {post.tags?.slice(0, 2).map((tag) => (
              <span key={tag} className="font-medium text-primary">
                {tag}
              </span>
            ))}
            <span>{formatBlogDate(post.publishedAt)}</span>
          </div>

          <h2
            className={`mt-2 font-bold leading-snug text-ink group-hover:text-primary ${
              featured ? "text-2xl md:text-[32px]" : "text-lg"
            }`}
          >
            {post.title}
          </h2>

          {excerpt ? (
            <p className={`mt-3 text-slate-600 ${featured ? "" : "line-clamp-3 text-sm"}`}>{excerpt}</p>
          ) : null}

          <div className="mt-auto flex items-center justify-between pt-5 text-sm">
            {post.author ? (
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <FaRegUser className="shrink-0" />
                {post.author}
              </span>
            ) : (
              <span />
            )}
            <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
              Read article <FaArrowRightLong className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
};

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    const fetchPosts = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/blog/getPublished`);
        const postsData = response.data?.success ? response.data.data : [];
        setPosts(Array.isArray(postsData) ? postsData : []);
      } catch (err) {
        console.error("Error fetching blog posts:", err);
        setError("Failed to load blog posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const [featuredPost, ...otherPosts] = posts;

  return (
    <>
      <SeoHead
        url="/blog"
        canonicalPath="/blog"
        defaults={{
          title: "Blog | Clean Same Day",
          description:
            "Cleaning tips, guides, and updates from Clean Same Day — professional home and office cleaning in Dubai.",
          keywords: [],
        }}
      />

      <PageShell>
        <PageHero
          title="Blog"
          breadcrumb={{ label: "Blog" }}
          subtitle="Practical advice from our Dubai cleaning professionals — for homes, offices, and everything in between."
        />

        <section className="section-padding">

          {loading && (
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n}>
                  <div className="aspect-[16/10] animate-pulse rounded-xl bg-surface" />
                  <div className="space-y-3 pt-5">
                    <div className="h-4 w-3/4 animate-pulse rounded-full bg-slate-200" />
                    <div className="h-3 w-full animate-pulse rounded-full bg-slate-100" />
                    <div className="h-3 w-5/6 animate-pulse rounded-full bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {error && (
            <div className="mx-auto max-w-lg card px-6 py-12 text-center">
              <p className="text-red-600 mb-4">{error}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-outline"
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !error && posts.length === 0 && (
            <div className="mx-auto max-w-lg card px-6 py-16 text-center">
              <p className="mb-2 text-2xl font-bold text-ink">
                No blog posts yet
              </p>
              <p className="text-gray-600 text-sm">
                Check back soon for cleaning tips and updates from our team.
              </p>
            </div>
          )}

          {!loading && !error && posts.length > 0 && (
            <div className="space-y-14">
              {featuredPost && (
                <Reveal className="border-b border-line pb-14">
                  <BlogCard post={featuredPost} featured />
                </Reveal>
              )}

              {otherPosts.length > 0 && (
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {otherPosts.map((post, i) => (
                    <Reveal key={post._id} delay={(i % 3) * 120}>
                      <BlogCard post={post} />
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </PageShell>
    </>
  );
};

export default Blog;
