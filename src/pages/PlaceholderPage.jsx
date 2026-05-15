import { Construction } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const titles = {
  '/call-insights': 'Call Insights',
  '/knowledge-base': 'Knowledge Base',
  '/prompts': 'Prompts',
  '/boxy-controls': 'Boxy Controls',
};

export default function PlaceholderPage() {
  const { pathname } = useLocation();
  const name = titles[pathname] || 'This page';

  return (
    <div className="page-content placeholder-page">
      <div className="placeholder-content">
        <Construction />
        <h2>{name}</h2>
        <p>This section is coming soon.</p>
      </div>
    </div>
  );
}
