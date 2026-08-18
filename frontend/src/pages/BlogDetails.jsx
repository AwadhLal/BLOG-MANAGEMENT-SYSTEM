import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import api from '../utils/api';

const BlogDetails = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const { data } = await api.get(`/blogs/${id}`);
      setBlog(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        await api.delete(`/blogs/${id}`);
        navigate('/blogs');
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to delete blog');
      }
    }
  };

  const canEdit = user && (user._id === blog?.author?._id || user.role === 'admin');

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="container">
        <div className="empty-state">
          <h3>Blog not found</h3>
          <Link to="/blogs" className="btn btn-primary">
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="blog-details">
        <img src={blog.coverImage} alt={blog.title} />
        <span className="category-badge">{blog.category}</span>
        <h1>{blog.title}</h1>
        <div className="blog-details-meta">
          <span>By {blog.author?.name}</span>
          <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
        </div>
        {blog.tags && blog.tags.length > 0 && (
          <div className="blog-tags">
            {blog.tags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="blog-details-content">{blog.content}</div>

        {canEdit && (
          <div className="blog-actions">
            <Link to={`/edit-blog/${blog._id}`} className="btn btn-primary">
              Edit
            </Link>
            <button onClick={handleDelete} className="btn btn-danger">
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogDetails;
