import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container">
      <div className="empty-state" style={{ paddingTop: '5rem' }}>
        <h1 style={{ fontSize: '5rem', color: '#667eea' }}>404</h1>
        <h3>Page Not Found</h3>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
