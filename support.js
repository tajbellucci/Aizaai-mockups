// Aiza Design System Support Script
// Minimal support for .dc.html design files

(function() {
  'use strict';

  // Register x-dc custom element
  if (!customElements.get('x-dc')) {
    class DesignCanvas extends HTMLElement {
      connectedCallback() {
        // Make the design canvas visible
        this.style.display = 'block';
        this.style.position = 'relative';
      }
    }
    customElements.define('x-dc', DesignCanvas);
  }

  // Handle helmet tag for meta information
  if (!customElements.get('helmet')) {
    class Helmet extends HTMLElement {
      connectedCallback() {
        // Process meta tags
        Array.from(this.querySelectorAll('meta')).forEach(meta => {
          const newMeta = document.createElement('meta');
          Array.from(meta.attributes).forEach(attr => {
            newMeta.setAttribute(attr.name, attr.value);
          });
          document.head.appendChild(newMeta);
        });

        // Process link tags
        Array.from(this.querySelectorAll('link')).forEach(link => {
          const newLink = document.createElement('link');
          Array.from(link.attributes).forEach(attr => {
            newLink.setAttribute(attr.name, attr.value);
          });
          document.head.appendChild(newLink);
        });

        // Process style tags
        Array.from(this.querySelectorAll('style')).forEach(style => {
          const newStyle = document.createElement('style');
          newStyle.textContent = style.textContent;
          document.head.appendChild(newStyle);
        });

        // Hide helmet from view
        this.style.display = 'none';
      }
    }
    customElements.define('helmet', Helmet);
  }

  // Ensure body is set up for design display
  document.addEventListener('DOMContentLoaded', function() {
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.overflow = 'auto';
  });
})();
