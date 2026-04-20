# LegalBind Website - WordPress Integration Guide

## Overview

This document provides comprehensive instructions for integrating the LegalBind website code into WordPress. The website has been built using React with Tailwind CSS and is fully responsive and production-ready.

## Project Structure

The project is organized as follows:

```
legalbind-website/
├── client/
│   ├── public/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ErrorBoundary.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── About.tsx
│   │   │   ├── LegalVault.tsx
│   │   │   ├── TrainingAcademy.tsx
│   │   │   ├── LegalCommentary.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── NotFound.tsx
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   └── index.html
├── package.json
└── WORDPRESS_INTEGRATION_GUIDE.md
```

## Design System

### Color Palette
- **Primary Teal**: #20c997 (Accent color for buttons, links, and highlights)
- **Dark Blue**: #3a4a5c (Header and CTA sections)
- **Charcoal**: #2c3e50 (Text and headings)
- **Light Gray**: #f8f9fa (Card backgrounds)
- **White**: #ffffff (Main background)

### Typography
- **Headings**: Playfair Display (serif) - Bold, elegant, professional
- **Body Text**: Inter (sans-serif) - Clean, readable, modern

### Component Library
The site uses shadcn/ui components for consistent, accessible UI elements:
- Buttons
- Cards
- Forms
- Dialogs
- Navigation components

## Pages Overview

### 1. Home Page (`/`)
- Hero section with value proposition
- Services overview grid
- Features section
- Call-to-action sections
- Navigation to all main sections

### 2. About Page (`/about`)
- Company mission and values
- Key principles
- Three pillars of LegalBind
- Legal disclaimer

### 3. Legal Vault Page (`/legal-vault`)
- Template categories overview
- 5 main template categories with descriptions
- Bundle pricing information
- Call-to-action to Training Academy

### 4. Training Academy Page (`/training-academy`)
- Educational module overview
- 4 core modules with detailed descriptions
- Topics covered for each module
- Call-to-action to Legal Vault

### 5. Legal Commentary Page (`/legal-commentary`)
- Blog-style article listing
- 6 sample articles with metadata
- Newsletter subscription section
- Category filtering

### 6. Contact Page (`/contact`)
- Contact information cards
- Contact form with validation
- Multiple contact methods
- Service area information

## WordPress Integration Methods

### Method 1: Custom Theme (Recommended)

#### Step 1: Create Theme Directory
```bash
wp-content/themes/legalbind/
```

#### Step 2: Create Theme Files

Create `functions.php`:
```php
<?php
// LegalBind Theme Functions

function legalbind_theme_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'custom-logo' );
    add_theme_support( 'responsive-embeds' );
}
add_action( 'after_setup_theme', 'legalbind_theme_setup' );

// Enqueue styles and scripts
function legalbind_enqueue_assets() {
    // Enqueue the compiled React app
    wp_enqueue_script( 'legalbind-app', get_template_directory_uri() . '/dist/index.js', array(), '1.0.0', true );
    wp_enqueue_style( 'legalbind-style', get_template_directory_uri() . '/dist/index.css', array(), '1.0.0' );
}
add_action( 'wp_enqueue_scripts', 'legalbind_enqueue_assets' );

// Register menus
function legalbind_register_menus() {
    register_nav_menus( array(
        'primary' => __( 'Primary Menu', 'legalbind' ),
    ) );
}
add_action( 'init', 'legalbind_register_menus' );
```

Create `style.css`:
```css
/*
Theme Name: LegalBind
Theme URI: https://legalbind.co.za
Description: Professional legal services website for South Africa
Version: 1.0.0
Author: LegalBind
License: GPL v2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
*/
```

Create `index.php`:
```php
<?php
/**
 * Main template file
 */
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
    <?php wp_body_open(); ?>
    <div id="root"></div>
    <?php wp_footer(); ?>
</body>
</html>
```

#### Step 3: Build and Deploy

1. Build the React application:
```bash
npm run build
```

2. Copy the compiled files to the theme directory:
```bash
cp -r dist/* wp-content/themes/legalbind/
```

3. Activate the theme in WordPress admin

### Method 2: Page Builder Integration (Elementor/Divi)

If you prefer using a page builder:

1. Create pages in WordPress for each section
2. Use the HTML code snippets provided below
3. Style using the page builder's native styling tools

### Method 3: Plugin Integration

Create a custom plugin that registers the React app as a page template:

Create `wp-content/plugins/legalbind-app/legalbind-app.php`:
```php
<?php
/**
 * Plugin Name: LegalBind App
 * Plugin URI: https://legalbind.co.za
 * Description: LegalBind website integration
 * Version: 1.0.0
 * Author: LegalBind
 */

function legalbind_enqueue_app() {
    wp_enqueue_script( 'legalbind-app', plugins_url( 'dist/index.js', __FILE__ ), array(), '1.0.0', true );
    wp_enqueue_style( 'legalbind-style', plugins_url( 'dist/index.css', __FILE__ ), array(), '1.0.0' );
}
add_action( 'wp_enqueue_scripts', 'legalbind_enqueue_app' );

// Register custom post type for templates
function legalbind_register_post_types() {
    register_post_type( 'legalbind_template', array(
        'public' => true,
        'label' => 'Legal Templates',
        'supports' => array( 'title', 'editor', 'thumbnail' ),
    ) );
}
add_action( 'init', 'legalbind_register_post_types' );
```

## HTML/CSS Snippets for WordPress

### Header Component
```html
<header class="bg-[#3a4a5c] text-white sticky top-0 z-50">
    <div class="container flex items-center justify-between h-16">
        <a href="/" class="flex items-center gap-2 font-bold text-xl">
            <span class="text-[#20c997]">◆</span>
            LegalBind
        </a>
        <nav class="hidden md:flex items-center gap-8">
            <a href="/" class="text-sm font-medium hover:text-[#20c997]">Home</a>
            <a href="/about" class="text-sm font-medium hover:text-[#20c997]">About</a>
            <a href="/legal-vault" class="text-sm font-medium hover:text-[#20c997]">Legal Vault</a>
            <a href="/training-academy" class="text-sm font-medium hover:text-[#20c997]">Training Academy</a>
            <a href="/legal-commentary" class="text-sm font-medium hover:text-[#20c997]">Legal Commentary</a>
            <a href="/contact" class="text-sm font-medium hover:text-[#20c997]">Contact</a>
        </nav>
    </div>
</header>
```

### Footer Component
```html
<footer class="bg-[#2c3e50] text-white">
    <div class="py-12">
        <div class="container">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                    <p class="text-sm text-gray-400 mb-4">
                        Structured legal education and professionally drafted documentation for South African individuals and SMEs.
                    </p>
                </div>
                <div>
                    <h4 class="font-bold text-white mb-4">PLATFORM</h4>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <li><a href="/legal-vault" class="hover:text-[#20c997]">Legal Vault</a></li>
                        <li><a href="/training-academy" class="hover:text-[#20c997]">Training Academy</a></li>
                        <li><a href="/legal-commentary" class="hover:text-[#20c997]">Legal Commentary</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-bold text-white mb-4">COMPANY</h4>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <li><a href="/about" class="hover:text-[#20c997]">About LegalBind</a></li>
                        <li><a href="/contact" class="hover:text-[#20c997]">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-bold text-white mb-4">CONTACT</h4>
                    <div class="space-y-4 text-sm">
                        <div>
                            <p class="text-gray-400 uppercase text-xs font-semibold mb-1">General Enquiries</p>
                            <a href="mailto:contact@legalbind.co.za" class="text-[#20c997] hover:underline">contact@legalbind.co.za</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</footer>
```

## Building for Production

### Build the React App
```bash
npm run build
```

This creates a `dist/` directory with:
- `index.js` - Compiled React application
- `index.css` - All styles (Tailwind CSS compiled)
- `index.html` - HTML template

### Deployment Checklist

- [ ] Update site title and meta descriptions
- [ ] Configure email addresses (contact@legalbind.co.za, advisory@legalbind.co.za)
- [ ] Set up contact form handling (Formspree, Netlify Forms, or custom backend)
- [ ] Configure SSL certificate
- [ ] Set up analytics (Google Analytics, Umami)
- [ ] Test all navigation links
- [ ] Test responsive design on mobile devices
- [ ] Set up CDN for static assets
- [ ] Configure caching headers
- [ ] Test form submissions
- [ ] Verify email notifications

## Customization Guide

### Changing Colors

Edit `client/src/index.css` and update the CSS variables:
```css
:root {
  --primary: #20c997;
  --primary-foreground: #ffffff;
  /* ... other colors ... */
}
```

### Adding New Pages

1. Create a new file in `client/src/pages/NewPage.tsx`
2. Add the route to `client/src/App.tsx`
3. Add navigation link to `client/src/components/Header.tsx`
4. Rebuild the application

### Updating Content

All content is hardcoded in the React components. To update:

1. Edit the relevant component file
2. Update the content directly in the JSX
3. Rebuild and redeploy

For dynamic content, consider:
- Creating a WordPress REST API integration
- Using a headless CMS (Contentful, Sanity)
- Adding a backend API for dynamic content

## Performance Optimization

### Recommended Optimizations

1. **Image Optimization**
   - Use WebP format for images
   - Implement lazy loading
   - Compress images before deployment

2. **Code Splitting**
   - The build process automatically splits code
   - Lazy load pages using React.lazy()

3. **Caching**
   - Set cache headers for static assets
   - Use browser caching for CSS/JS files

4. **CDN**
   - Serve static assets from a CDN
   - Use CloudFlare or similar service

## SEO Optimization

### Meta Tags

Update `client/index.html` with proper meta tags:
```html
<meta name="description" content="Professional legal documentation and education for South Africa">
<meta name="keywords" content="legal templates, south africa, contracts, employment">
<meta property="og:title" content="LegalBind - Professional Legal Documentation">
<meta property="og:description" content="Professionally drafted legal templates and education">
<meta property="og:image" content="https://legalbind.co.za/og-image.png">
```

### Sitemap

Create an XML sitemap at `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://legalbind.co.za/</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://legalbind.co.za/about</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://legalbind.co.za/legal-vault</loc>
    <priority>0.9</priority>
  </url>
  <!-- ... other pages ... -->
</urlset>
```

## Troubleshooting

### Common Issues

**Issue: React app not loading**
- Check that all JavaScript files are properly enqueued
- Verify the build process completed successfully
- Check browser console for errors

**Issue: Styles not applying**
- Ensure CSS file is properly linked
- Check for CSS conflicts with WordPress themes
- Verify Tailwind CSS is properly compiled

**Issue: Navigation not working**
- Verify routes are correctly defined in App.tsx
- Check that wouter router is properly configured
- Test in browser console for routing errors

## Support and Maintenance

### Regular Maintenance Tasks

1. **Monthly**
   - Check for security updates
   - Review analytics
   - Test all forms and contact methods

2. **Quarterly**
   - Update dependencies
   - Review performance metrics
   - Backup database and files

3. **Annually**
   - Security audit
   - Performance optimization review
   - Content audit and updates

## Additional Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [WordPress Plugin Development](https://developer.wordpress.org/plugins/)
- [WordPress Theme Development](https://developer.wordpress.org/themes/)

## License

This website template is provided as-is for use with the LegalBind platform. All rights reserved.

---

For questions or support, contact: support@legalbind.co.za
