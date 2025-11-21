import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Placeholder for a real analytics service
const analytics = {
  trackPage: (path) => {
    console.log(`[Analytics] Page view: ${path}`);
  },
};

const Analytics = () => {
  const location = useLocation();

  useEffect(() => {
    // This is where you would call your analytics tracking service
    analytics.trackPage(location.pathname + location.search);
  }, [location]);

  return null;
};

export default Analytics;