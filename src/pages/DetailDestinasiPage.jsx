import React from 'react';
import BreadcrumbBar from '../components/BreadcrumbBar.jsx';
import DetailDestinasiSec01 from '../components/DetailDestinasiSec01.jsx';
import PageRuntime from '../components/PageRuntime.jsx';

export default function DetailDestinasiPage() {
  return (
    <>
      <PageRuntime pageKey="destination-details" />
      <BreadcrumbBar title="Destinations Details" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-1283" data-elementor-id="1283" data-elementor-type="wp-page">
      <DetailDestinasiSec01 />
        </div>
        </div>
      </div>
    </>
  );
}
