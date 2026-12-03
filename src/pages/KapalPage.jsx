import React from 'react';
import BreadcrumbBar from '../components/BreadcrumbBar.jsx';
import KapalSec01 from '../components/KapalSec01.jsx';
import PageRuntime from '../components/PageRuntime.jsx';

export default function KapalPage() {
  return (
    <>
      <PageRuntime pageKey="yachts" />
      <BreadcrumbBar title="Our Yachts" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-1198" data-elementor-id="1198" data-elementor-type="wp-page">
      <KapalSec01 />
        </div>
        </div>
      </div>
    </>
  );
}
