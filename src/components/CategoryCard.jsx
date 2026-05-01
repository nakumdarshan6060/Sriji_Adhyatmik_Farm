import { Link } from 'react-router-dom';

export function CategoryCard({ category }) {
  return (
    <Link to={`/category/${category.key}`} className="category-card">
      <span>{category.label}</span>
      <p>{category.description}</p>
    </Link>
  );
}
