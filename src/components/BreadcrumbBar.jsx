import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const PAGE_TITLES = {
  '/our-yachts': 'Our Yachts',
  '/popular-destinations': 'Popular Destinations',
  '/destinations-details': 'Destinations Details',
  '/our-blog': 'Our Blog',
  '/contact': 'Contact',
};

export default function BreadcrumbBar({ title }) {
  const location = useLocation();
  const pageTitle = title || PAGE_TITLES[location.pathname] || 'Tripzap';

  return (
    <section className="tripzap-breadcrumb" aria-label={`${pageTitle} breadcrumb`}>
      <div className="tripzap-breadcrumb__content">
        <h1>{pageTitle}</h1>
        <nav aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li className="tripzap-breadcrumb__separator" aria-hidden="true">›</li>
            <li aria-current="page">{pageTitle}</li>
          </ol>
        </nav>
      </div>
    </section>
  );
}
