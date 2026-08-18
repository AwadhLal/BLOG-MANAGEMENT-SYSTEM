import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../utils/api';

const Home = () => {
  const [featuredBlogs, setFeaturedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedBlogs = async () => {
      try {
        const { data } = await api.get('/blogs');
        setFeaturedBlogs(data.slice(0, 3));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedBlogs();
  }, []);

  return (
    <div>
      <section className="hero">
        <h1>Welcome to BlogHub</h1>
        <p>Discover amazing stories, share your thoughts, and connect with writers</p>
        <div className="hero-buttons">
          <Link to="/blogs" className="btn btn-primary">
            Explore Blogs
          </Link>
          <Link to="/register" className="btn btn-secondary">
            Get Started
          </Link>
        </div>
      </section>

      <div className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Featured Blogs</h2>
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : featuredBlogs.length > 0 ? (
          <div className="blog-grid">
            {featuredBlogs.map((blog) => (
              <div key={blog._id} className="blog-card">
                <img src={blog.coverImage} alt={blog.title} />
                <div className="blog-card-content">
                  <span className="category-badge">{blog.category}</span>
                  <h3>{blog.title}</h3>
                  <p>{blog.excerpt}</p>
                  <div className="blog-meta">
                    <span>By {blog.author?.name}</span>
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                  </div>
                  <Link to={`/blogs/${blog._id}`} className="btn btn-primary">
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No blogs yet</h3>
            <p>Be the first to create a blog!</p>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/blogs" className="btn btn-primary">
            View All Blogs
          </Link>
        </div>
      </div>

      <footer className="footer">
        <p>&copy; 2026 BlogHub - Novexa Technologies. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
