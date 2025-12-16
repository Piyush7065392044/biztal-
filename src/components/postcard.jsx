import React from "react";
import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="post-card">
      {post.featured_media && (
        <img src={post.featured_media} alt={post.title.rendered} />
      )}
      <h2 dangerouslySetInnerHTML={{ __html: post.title.rendered }}></h2>
      <p dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}></p>
      <Link className="read-more" to={`/post/${post.id}`}>Read More</Link>
    </div>
  );
}
