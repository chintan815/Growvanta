import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords }) => {
  const defaultTitle = 'GrowVanta | Social Media Management & Digital Marketing Agency';
  const defaultDesc = 'GrowVanta helps businesses grow online with professional social media management, content creation, branding and digital marketing.';
  
  return (
    <Helmet>
      <title>{title ? `${title} | GrowVanta` : defaultTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      {keywords && <meta name="keywords" content={keywords} />}
    </Helmet>
  );
};

export default SEO;
