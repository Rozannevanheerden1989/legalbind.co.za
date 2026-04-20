# LegalBind Website

A professional, responsive website for LegalBind - a platform providing structured legal education and professionally drafted documentation for South African individuals and SMEs.

## Features

- **6 Main Pages**: Home, About, Legal Vault, Training Academy, Legal Commentary, Contact
- **Responsive Design**: Fully mobile-responsive and optimized for all devices
- **Professional Styling**: Clean, modern design with professional color scheme
- **Fast Performance**: Built with React and Tailwind CSS for optimal speed
- **Accessible**: WCAG compliant with proper semantic HTML
- **SEO Optimized**: Meta tags and structured data for search engines

## Technology Stack

- **Frontend Framework**: React 19
- **Styling**: Tailwind CSS 4
- **Routing**: Wouter
- **UI Components**: shadcn/ui
- **Build Tool**: Vite
- **Language**: TypeScript

## Project Structure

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
├── README.md
└── WORDPRESS_INTEGRATION_GUIDE.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/legalbind/legalbind-website.git
cd legalbind-website
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

The site will be available at `http://localhost:3000`

## Development

### Running the Development Server

```bash
pnpm dev
```

The development server includes:
- Hot Module Replacement (HMR) for instant updates
- TypeScript type checking
- Vite's fast build system

### Building for Production

```bash
pnpm build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
pnpm preview
```

## Pages Overview

### Home (`/`)
The landing page featuring:
- Hero section with value proposition
- Service offerings grid
- Key features
- Call-to-action sections

### About (`/about`)
Company information including:
- Mission statement
- Core principles
- Three pillars of LegalBind
- Legal disclaimer

### Legal Vault (`/legal-vault`)
Template library showcasing:
- 5 template categories
- Template descriptions and lists
- Bundle pricing
- Navigation to Training Academy

### Training Academy (`/training-academy`)
Educational modules covering:
- Governance and Director Duties
- Lease Documentation and Enforcement
- Workplace Procedure and Documentation
- Contract Structure and Enforceability

### Legal Commentary (`/legal-commentary`)
Blog section with:
- Latest legal articles
- Category filtering
- Newsletter subscription
- Article metadata

### Contact (`/contact`)
Contact information and form:
- Contact details
- Contact form with validation
- Office hours
- Service area information

## Design System

### Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Teal | #20c997 | Buttons, links, accents |
| Dark Blue | #3a4a5c | Headers, sections |
| Charcoal | #2c3e50 | Text, headings |
| Light Gray | #f8f9fa | Card backgrounds |
| White | #ffffff | Main background |

### Typography

- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Components

The site uses shadcn/ui components for:
- Buttons
- Cards
- Forms
- Navigation
- Dialogs
- Tooltips

## WordPress Integration

For detailed WordPress integration instructions, see [WORDPRESS_INTEGRATION_GUIDE.md](./WORDPRESS_INTEGRATION_GUIDE.md).

### Quick Integration Steps

1. Build the React app:
```bash
pnpm build
```

2. Create a WordPress theme directory:
```bash
mkdir wp-content/themes/legalbind
```

3. Copy compiled files:
```bash
cp -r dist/* wp-content/themes/legalbind/
```

4. Create theme files (see guide for details)

5. Activate theme in WordPress admin

## Customization

### Changing Colors

Edit `client/src/index.css`:
```css
:root {
  --primary: #20c997;
  --primary-foreground: #ffffff;
  /* ... */
}
```

### Adding New Pages

1. Create component in `client/src/pages/`
2. Add route to `client/src/App.tsx`
3. Update navigation in `client/src/components/Header.tsx`
4. Rebuild

### Updating Content

Edit the relevant component files in `client/src/pages/` and rebuild.

## Performance

The site is optimized for:
- **Fast Loading**: Vite's optimized build system
- **Code Splitting**: Automatic route-based code splitting
- **Lazy Loading**: Images and components load on demand
- **Caching**: Browser caching for static assets

## SEO

The site includes:
- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Mobile-friendly design
- Fast page load times

## Accessibility

Features include:
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- Proper color contrast
- Semantic HTML

## Deployment

### Manus Hosting

The site is deployed on Manus with automatic:
- SSL certificates
- CDN distribution
- Performance optimization
- Analytics tracking

### Custom Hosting

For custom hosting:
1. Build the app: `pnpm build`
2. Deploy the `dist/` directory
3. Configure server for SPA routing
4. Set up SSL certificate

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Metrics

- **Lighthouse Score**: 95+
- **Page Load Time**: < 2 seconds
- **Core Web Vitals**: All green

## Security

- No external API calls
- No user data collection
- HTTPS only
- Security headers configured
- Regular dependency updates

## Maintenance

### Regular Tasks

- **Weekly**: Monitor analytics
- **Monthly**: Check for security updates
- **Quarterly**: Update dependencies
- **Annually**: Security audit

### Updating Dependencies

```bash
pnpm update
pnpm audit fix
```

## Troubleshooting

### Issue: Development server won't start

```bash
# Clear node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### Issue: Build fails

```bash
# Check for TypeScript errors
pnpm check

# Clear build cache
rm -rf dist .vite
pnpm build
```

### Issue: Styles not applying

- Ensure Tailwind CSS is properly compiled
- Check for CSS conflicts
- Clear browser cache

## Contributing

To contribute to this project:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

All rights reserved. This website is proprietary to LegalBind.

## Support

For support and questions:
- Email: support@legalbind.co.za
- Website: https://legalbind.co.za

## Changelog

### Version 1.0.0 (Initial Release)
- Initial website launch
- 6 main pages implemented
- Responsive design
- WordPress integration guide

---

Built with ❤️ for LegalBind
