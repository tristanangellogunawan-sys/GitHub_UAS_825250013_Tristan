import React from 'react';
import BreadcrumbBar from '../components/BreadcrumbBar.jsx';
import KontakSec01 from '../components/KontakSec01.jsx';
import KontakSec02 from '../components/KontakSec02.jsx';
import PageRuntime from '../components/PageRuntime.jsx';

export default function KontakPage() {
  return (
    <>
      <PageRuntime pageKey="contact" />
      <BreadcrumbBar title="Contact" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-1227" data-elementor-id="1227" data-elementor-type="wp-page">
      <KontakSec01 />
      <KontakSec02 />
        </div>
        </div>
      </div>
    </>
  );
}
