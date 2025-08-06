// client/src/components/DynamicStyles.js

import React from 'react';
import { useConfig } from '../contexts/ConfigContext';

const DynamicStyles = () => {
  const { config } = useConfig();

  if (!config) return null;

  return (
    <style>
      {`
        :root {
          --primary-color: ${config.primaryColor || '#f472b6'};
          --secondary-color: ${config.secondaryColor || '#fbcfe8'};
          --background-color: ${config.backgroundColor || '#fffaf0'};
        }
        
        body {
          background-color: var(--background-color);
        }
        
        .text-primary {
          color: var(--primary-color);
        }
        
        .bg-primary {
          background-color: var(--primary-color);
        }
        
        .border-primary {
          border-color: var(--primary-color);
        }
        
        .hover-bg-primary:hover {
          background-color: var(--primary-color);
        }
        
        .bg-secondary {
          background-color: var(--secondary-color);
        }
      `}
    </style>
  );
};

export default DynamicStyles;