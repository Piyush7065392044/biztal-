import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchSinglePost, fetchRelatedPostsByCategory } from "../services/api";
import Loader from "../components/Loader";
import PostCard from "../components/postcard";

export default function SinglePost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPost = async () => {
      try {
        const data = await fetchSinglePost(id);
        setPost(data);
        if (data.categories.length > 0) {
          const related = await fetchRelatedPostsByCategory(data.categories[0]);
          setRelatedPosts(related.filter(p => p.id !== data.id));
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getPost();
  }, [id]);

  if (loading) return <Loader />;
  if (!post) return <p>Post not found</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <h1 dangerouslySetInnerHTML={{ __html: post.title.rendered }}></h1>
      {post.featured_media && <img src={post.featured_media} alt={post.title.rendered} style={{ width: "100%", margin: "20px 0" }} />}
      <div dangerouslySetInnerHTML={{ __html: post.content.rendered }}></div>

      <h3>Related Posts</h3>
      {relatedPosts.map(rp => (
        <PostCard key={rp.id} post={rp} />
      ))}
    </div>
  );
}
