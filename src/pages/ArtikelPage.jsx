import React from 'react';
import BreadcrumbBar from '../components/BreadcrumbBar.jsx';
import ArtikelSec01 from '../components/ArtikelSec01.jsx';
import ArtikelSec02 from '../components/ArtikelSec02.jsx';
import PageRuntime from '../components/PageRuntime.jsx';

export default function ArtikelPage() {
  return (
    <>
      <PageRuntime pageKey="blog" />
      <BreadcrumbBar title="Our Blog" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-1263" data-elementor-id="1263" data-elementor-type="wp-page">
      <ArtikelSec01 />
      <ArtikelSec02 />
        </div>
        </div>
      </div>
    </>
  );
}
