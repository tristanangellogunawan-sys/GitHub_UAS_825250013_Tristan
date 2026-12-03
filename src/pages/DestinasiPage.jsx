import React from 'react';
import BreadcrumbBar from '../components/BreadcrumbBar.jsx';
import DestinasiSec01 from '../components/DestinasiSec01.jsx';
import PageRuntime from '../components/PageRuntime.jsx';

export default function DestinasiPage() {
  return (
    <>
      <PageRuntime pageKey="popular-destinations" />
      <BreadcrumbBar title="Popular Destinations" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-1275" data-elementor-id="1275" data-elementor-type="wp-page">
      <DestinasiSec01 />
        </div>
        </div>
      </div>
    </>
  );
}
