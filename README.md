# TAP - Truckers Affiliate Program Website

## Project Overview
- **Name**: TAP - Truckers Affiliate Program
- **Goal**: Comprehensive website for trucking business support and affiliate program
- **Features**: Services showcase, weekly webinars, affiliate program signup, partner network

## URLs
- **Development**: https://3000-ivpnrkx891pqwtqpn75g7-6532622b.e2b.dev
- **Local**: http://localhost:3000

## Currently Completed Features
- ✅ **Homepage with TAP Branding**: Complete homepage featuring TAP logo color scheme (orange to yellow gradient)
- ✅ **Navigation**: Responsive navigation with Home, Services, Webinar, Affiliate Program, Contact links
- ✅ **Hero Section**: Eye-catching hero with gradient background matching logo colors
- ✅ **Services Section**: Comprehensive services including Driver Recruiting, Business Funding, Insurance
- ✅ **Webinar Section**: Weekly webinar information and registration (Tuesdays 7PM Eastern)
- ✅ **Partners Section**: Trusted partners showcase (Cornerstone Insurance, ADP, Operfi, RigNation)
- ✅ **Testimonials**: Client testimonials from John Smith and Sarah Johnson
- ✅ **Affiliate Signup**: Complete form for joining TAP affiliate program
- ✅ **Services Page**: Detailed services breakdown from PDF content
- ✅ **Webinar Page**: Dedicated webinar page with agenda and topics
- ✅ **Responsive Design**: Mobile-friendly design with Tailwind CSS
- ✅ **Custom Styling**: TAP-branded CSS with animations and effects

## Functional Entry URIs
- `GET /` - Homepage with complete TAP showcase
- `GET /services` - Comprehensive services listing with categories:
  - Authority & Compliance
  - Insurance Services  
  - Business Funding
  - Factoring Services
  - Technology Solutions
  - Business Support
- `GET /webinar` - Weekly webinar information and registration
- `GET /static/style.css` - Custom TAP-branded stylesheet

## Data Architecture
- **Data Models**: Static content-based website with form structures for:
  - Affiliate signup (First/Last Name, Company, Phone, Email, Address)
  - Webinar registration
  - Service inquiries
- **Storage Services**: Static file serving via Cloudflare Pages
- **Data Flow**: Client-side forms → Future API integration for form processing

## User Guide
### For Truckers and Fleet Owners:
1. **Explore Services**: Visit homepage to see comprehensive trucking business support services
2. **Join Webinars**: Register for weekly Tuesday 7PM Eastern webinars on business growth
3. **Become Affiliate**: Fill out affiliate program form to join TAP network
4. **Browse Partners**: View trusted partners for insurance, payroll, and technology solutions

### For Business Users:
1. **Service Categories**: Navigate to Services page for detailed service breakdown
2. **Webinar Content**: Check webinar page for topics like authority setup, compliance, scaling
3. **Contact Options**: Use contact information in footer or navigation

## Technical Stack
- **Platform**: Cloudflare Pages with Hono framework
- **Frontend**: React/TSX with Tailwind CSS
- **Build Tool**: Vite
- **Runtime**: Cloudflare Workers
- **Icons**: Font Awesome 6.4.0
- **Process Management**: PM2 for development

## Design System
- **Primary Colors**: 
  - TAP Orange: #ff6600
  - TAP Yellow: #ffcc00  
  - TAP Deep Orange: #ff4500
- **Typography**: Sans-serif fonts with gradient text effects
- **Layout**: Responsive grid system with mobile-first design
- **Components**: Reusable sections with consistent TAP branding

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ Active (Development Server)
- **Tech Stack**: Hono + TypeScript + TailwindCSS + Font Awesome
- **Last Updated**: September 26, 2025

## Features Not Yet Implemented
- Contact form processing
- Webinar registration backend
- Affiliate program form submission
- User dashboard for affiliates
- Payment processing integration
- CRM integration for lead management

## Recommended Next Steps for Development
1. **Backend Integration**: Add API routes for form processing and data storage
2. **Database Setup**: Implement Cloudflare D1 for affiliate and lead management
3. **Email System**: Integrate email service for webinar notifications and affiliate communications
4. **User Authentication**: Add login system for affiliate dashboard
5. **Analytics**: Implement tracking for webinar signups and affiliate conversions
6. **CMS Integration**: Add content management for easy webinar and service updates
7. **SEO Optimization**: Add meta tags, structured data, and sitemap
8. **Performance**: Optimize images and implement caching strategies

## Development Commands
```bash
# Start development server
npm run build && pm2 start ecosystem.config.cjs

# Build for production
npm run build

# Deploy to Cloudflare Pages
npm run deploy

# Clean and restart
npm run clean-port && pm2 restart tap-website
```