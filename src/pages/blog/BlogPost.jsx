import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaRegCalendarAlt, FaRegUser } from "react-icons/fa";
import BlogContent from "../../components/BlogContent";
import BlogSeoHead from "../../components/BlogSeoHead";
import Button from "../../components/ui/Button";
import PageShell from "../../components/layout/PageShell";
import { BASE_URL } from "../../constants";
import heroFallback from "../../assets_optimized/images/servicebg.webp";
import {
  formatBlogDate,
  getFeaturedImageAlt,
  getFeaturedImageUrl,
} from "../../utils/blog";

const BlogNotFound = () => (
  <div className="container-x flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
    <p className="text-sm font-semibold text-secondary">404</p>
    <h1 className="mt-2 text-3xl font-bold">Post not found</h1>
    <p className="mb-8 mt-3 text-slate-600">
      This blog post may have been removed or is not published yet.
    </p>
    <Link to="/blog" className="btn-navy">
      Back to Blog <FaArrowRightLong />
    </Link>
  </div>
);

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    const fetchPost = async () => {
      setLoading(true);
      setNotFound(false);

      try {
        const response = await axios.get(`${BASE_URL}/blog/getBySlug`, {
          params: { slug },
        });

        const postData = response.data?.success ? response.data.data : null;

        if (!postData || postData.status !== "published") {
          setPost(null);
          setNotFound(true);
          return;
        }

        setPost(postData);
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          console.error("Error fetching blog post:", err);
          setNotFound(true);
        }
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] w-full items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-line border-t-primary" />
          <p className="text-slate-500">Loading blog post...</p>
        </div>
      </div>
    );
  }

  if (notFound || !post) {
    return <BlogNotFound />;
  }

  const heroImage =
    getFeaturedImageUrl(post.featuredImage) || heroFallback;
  const imageAlt = getFeaturedImageAlt(post.featuredImage, post.title);

  return (
    <>
      <BlogSeoHead post={post} />

      <PageShell>
        <article className="container-x max-w-3xl pb-16 pt-8 md:pb-24 md:pt-12">
          <nav className="flex items-center gap-1.5 text-sm text-slate-500" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-primary">
              Blog
            </Link>
          </nav>

          {post.tags?.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-primary">
              {post.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}

          <h1 className="mt-3 text-[30px] font-bold leading-[1.2] md:text-[42px]">{post.title}</h1>

          <div className="mt-5 flex flex-wrap items-center gap-5 border-b border-line pb-6 text-sm text-slate-500">
            {post.author ? (
              <span className="inline-flex items-center gap-2">
                <FaRegUser />
                {post.author}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-2">
              <FaRegCalendarAlt />
              {formatBlogDate(post.publishedAt)}
            </span>
          </div>

          <img
            src={heroImage}
            alt={imageAlt}
            {...{ fetchpriority: "high" }}
            decoding="async"
            className="mt-8 block h-auto w-full rounded-xl"
          />

          <div className="mt-10">
            <BlogContent html={post.content} />
          </div>

          <div className="mt-14 rounded-xl bg-surface p-8">
            <p className="text-xl font-bold text-ink">Need professional cleaning in Dubai?</p>
            <p className="mb-6 mt-2 text-slate-600">
              Our team is ready to help — same-day booking available.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button to="/contact-us" variant="primary">
                Contact Us
              </Button>
              <Button to="/service" variant="outline">
                View Services
              </Button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/blog")}
            className="link-arrow mt-10 text-sm"
          >
            ← Back to all articles
          </button>
        </article>
      </PageShell>
    </>
  );
};

export default BlogPost;
