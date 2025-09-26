import { Hono } from 'hono'
import { renderer } from './renderer'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

app.use(renderer)
app.use('/static/*', serveStatic({ root: './public' }))

// Navigation component
const Navigation = () => (
  <nav className="bg-white shadow-lg border-b-4 border-gradient-to-r from-tap-orange to-tap-yellow">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold bg-gradient-to-r from-tap-deep-orange to-tap-yellow bg-clip-text text-transparent">
              TAP
            </span>
            <span className="text-gray-700 ml-2">Truckers Affiliate Program</span>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="/" className="text-gray-700 hover:text-tap-orange transition-colors">Home</a>
          <a href="/services" className="text-gray-700 hover:text-tap-orange transition-colors">Services</a>
          <a href="/webinar" className="text-gray-700 hover:text-tap-orange transition-colors">Webinar</a>
          <a href="/affiliate" className="text-gray-700 hover:text-tap-orange transition-colors">Affiliate Program</a>
          <a href="/contact" className="bg-gradient-to-r from-tap-orange to-tap-yellow text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all">Contact</a>
        </div>
      </div>
    </div>
  </nav>
)

// Hero section component
const HeroSection = () => (
  <section className="bg-gradient-to-br from-tap-deep-orange via-tap-orange to-tap-yellow text-white py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl md:text-6xl font-bold mb-6">
        <i className="fas fa-truck mr-4"></i>
        Grow Your Trucking Business with TAP
      </h1>
      <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
        Compliance, Safety, Hiring, Funding, and More - Your Complete Partner in Trucking Success
      </p>
      <div className="space-x-4">
        <button className="bg-white text-tap-orange px-8 py-3 rounded-lg font-semibold hover:shadow-xl transition-all text-lg">
          Join Now
        </button>
        <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-tap-orange transition-all text-lg">
          Learn More
        </button>
      </div>
    </div>
  </section>
)

// Services section component
const ServicesSection = () => (
  <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-xl transition-all">
          <div className="w-16 h-16 bg-gradient-to-r from-tap-orange to-tap-yellow rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-users text-white text-2xl"></i>
          </div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Driver Recruiting</h3>
          <p className="text-gray-600 mb-4">Connect with qualified drivers and grow your fleet</p>
          <ul className="text-left text-gray-600 space-y-2">
            <li><i className="fas fa-check text-tap-orange mr-2"></i>Background screening</li>
            <li><i className="fas fa-check text-tap-orange mr-2"></i>CDL verification</li>
            <li><i className="fas fa-check text-tap-orange mr-2"></i>Safety record review</li>
          </ul>
          <button className="mt-4 text-tap-orange font-semibold hover:text-tap-deep-orange">
            <i className="fas fa-truck mr-2"></i>Need Drivers? Contact Us
          </button>
        </div>
        
        <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-xl transition-all">
          <div className="w-16 h-16 bg-gradient-to-r from-tap-orange to-tap-yellow rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-dollar-sign text-white text-2xl"></i>
          </div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Business Funding</h3>
          <p className="text-gray-600 mb-4">Secure the capital you need to grow</p>
          <ul className="text-left text-gray-600 space-y-2">
            <li><i className="fas fa-check text-tap-orange mr-2"></i>0% interest lines of credit</li>
            <li><i className="fas fa-check text-tap-orange mr-2"></i>Working capital</li>
            <li><i className="fas fa-check text-tap-orange mr-2"></i>Term loans</li>
          </ul>
          <button className="mt-4 bg-gradient-to-r from-tap-orange to-tap-yellow text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all">
            Apply Now
          </button>
        </div>
        
        <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-xl transition-all">
          <div className="w-16 h-16 bg-gradient-to-r from-tap-orange to-tap-yellow rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-shield-alt text-white text-2xl"></i>
          </div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Insurance</h3>
          <p className="text-gray-600 mb-4">Comprehensive coverage for your trucking business</p>
          <ul className="text-left text-gray-600 space-y-2">
            <li><i className="fas fa-check text-tap-orange mr-2"></i>Commercial auto insurance</li>
            <li><i className="fas fa-check text-tap-orange mr-2"></i>General liability</li>
            <li><i className="fas fa-check text-tap-orange mr-2"></i>Cargo coverage</li>
          </ul>
          <button className="mt-4 bg-gradient-to-r from-tap-orange to-tap-yellow text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all">
            Get a Quote
          </button>
        </div>
      </div>
    </div>
  </section>
)

// Webinar section component
const WebinarSection = () => (
  <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-4xl font-bold mb-8">Weekly Webinar</h2>
      <p className="text-xl mb-6">Every Tuesday at 7 PM Eastern</p>
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 max-w-2xl mx-auto mb-8">
        <h3 className="text-2xl font-semibold mb-4">Building Your Authority: A Roadmap to Success</h3>
        <p className="mb-6">Essential Knowledge, Tools, and Partners for New Trucking Authorities</p>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold mb-2">Previous Topics:</h4>
            <ul className="space-y-1">
              <li>Business Growth Strategies</li>
              <li>Compliance Updates</li>
              <li>Understanding Your Numbers</li>
              <li>Ways to Scale</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">What You'll Learn:</h4>
            <ul className="space-y-1">
              <li>Authority Setup & Compliance</li>
              <li>Insurance & Risk Management</li>
              <li>Finding Quality Drivers</li>
              <li>Financial Planning</li>
            </ul>
          </div>
        </div>
      </div>
      <button className="bg-gradient-to-r from-tap-orange to-tap-yellow text-white px-8 py-3 rounded-lg font-semibold hover:shadow-xl transition-all text-lg">
        Register for Next Webinar
      </button>
    </div>
  </section>
)

// Trusted Partners section
const PartnersSection = () => (
  <section className="py-16 bg-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
        <i className="fas fa-star text-tap-yellow mr-2"></i>
        Trusted Partners
      </h2>
      <div className="grid md:grid-cols-4 gap-8 items-center justify-items-center">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <i className="fas fa-shield-alt text-4xl text-tap-orange mb-2"></i>
          <h3 className="font-semibold">Cornerstone Insurance</h3>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <i className="fas fa-calculator text-4xl text-tap-orange mb-2"></i>
          <h3 className="font-semibold">ADP</h3>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <i className="fas fa-chart-line text-4xl text-tap-orange mb-2"></i>
          <h3 className="font-semibold">Operfi</h3>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <i className="fas fa-truck text-4xl text-tap-orange mb-2"></i>
          <h3 className="font-semibold">RigNation</h3>
        </div>
      </div>
    </div>
  </section>
)

// Testimonials section
const TestimonialsSection = () => (
  <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">What Our Clients Say</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-50 p-8 rounded-lg">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-tap-orange to-tap-yellow rounded-full flex items-center justify-center">
              <i className="fas fa-user text-white"></i>
            </div>
            <div className="ml-4">
              <h3 className="font-semibold text-gray-800">John Smith</h3>
              <p className="text-gray-600">Fleet Owner</p>
            </div>
          </div>
          <p className="text-gray-700 italic">"TAP helped us find reliable drivers and secure the funding we needed to expand. Highly recommended!"</p>
        </div>
        
        <div className="bg-gray-50 p-8 rounded-lg">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-tap-orange to-tap-yellow rounded-full flex items-center justify-center">
              <i className="fas fa-user text-white"></i>
            </div>
            <div className="ml-4">
              <h3 className="font-semibold text-gray-800">Sarah Johnson</h3>
              <p className="text-gray-600">Transportation Company</p>
            </div>
          </div>
          <p className="text-gray-700 italic">"The weekly webinars provide invaluable insights into industry trends and compliance updates."</p>
        </div>
      </div>
    </div>
  </section>
)

// Affiliate signup section
const AffiliateSection = () => (
  <section className="py-16 bg-gradient-to-r from-tap-deep-orange via-tap-orange to-tap-yellow text-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Become a TAP Affiliate</h2>
        <p className="text-xl">Join our exclusive network and grow your trucking business</p>
      </div>
      
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
        <form className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">First Name</label>
            <input type="text" className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" placeholder="Enter your first name" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Last Name</label>
            <input type="text" className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" placeholder="Enter your last name" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Company Name</label>
            <input type="text" className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" placeholder="Enter your company name" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Phone Number</label>
            <input type="tel" className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" placeholder="(555) 123-4567" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input type="email" className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" placeholder="Enter your email" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">Address</label>
            <textarea className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 h-24" placeholder="Enter your address"></textarea>
          </div>
          <div className="md:col-span-2 text-center">
            <button type="submit" className="bg-white text-tap-orange px-8 py-3 rounded-lg font-semibold hover:shadow-xl transition-all text-lg">
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
)

// Footer component
const Footer = () => (
  <footer className="bg-gray-900 text-white py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="text-2xl font-bold bg-gradient-to-r from-tap-orange to-tap-yellow bg-clip-text text-transparent mb-4">
            TAP - Trucking Affiliate Program
          </h3>
          <p className="text-gray-400">Your Partner in Trucking Success</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact Info</h4>
          <div className="space-y-2 text-gray-400">
            <p><i className="fas fa-envelope mr-2 text-tap-orange"></i>info@taptrucking.com</p>
            <p><i className="fas fa-phone mr-2 text-tap-orange"></i>(555) 123-4567</p>
            <p><i className="fas fa-calendar mr-2 text-tap-orange"></i>Webinar: Tuesdays at 7 PM Eastern</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-gray-400">
            <li>Driver Recruiting</li>
            <li>Business Funding</li>
            <li>Insurance Services</li>
            <li>Authority & Compliance</li>
            <li>Payroll & Accounting</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
        <p>&copy; 2025 Trucking Affiliate Program. All rights reserved.</p>
      </div>
    </div>
  </footer>
)

// Main homepage
const HomePage = () => (
  <div>
    <Navigation />
    <HeroSection />
    <ServicesSection />
    <WebinarSection />
    <PartnersSection />
    <TestimonialsSection />
    <AffiliateSection />
    <Footer />
  </div>
)

app.get('/', (c) => {
  return c.render(<HomePage />, { title: 'TAP - Truckers Affiliate Program | Grow Your Trucking Business' })
})

// Additional routes
app.get('/services', (c) => {
  return c.render(
    <div>
      <Navigation />
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Services</h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Comprehensive services from the PDF */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-tap-orange">Authority & Compliance</h3>
              <ul className="space-y-2 text-gray-600">
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Authority setup</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>FMCSA compliance</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Permits & licensing</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-tap-orange">Insurance Services</h3>
              <ul className="space-y-2 text-gray-600">
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Commercial auto</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>General liability</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Cargo coverage</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-tap-orange">Business Funding</h3>
              <ul className="space-y-2 text-gray-600">
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Equipment financing</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Working capital</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Lines of credit</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-tap-orange">Factoring Services</h3>
              <ul className="space-y-2 text-gray-600">
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Broker factoring</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Carrier factoring</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Fast payment processing</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-tap-orange">Technology Solutions</h3>
              <ul className="space-y-2 text-gray-600">
                <li><i className="fas fa-check text-tap-orange mr-2"></i>ELD systems</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Fleet management</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Dispatching software</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-tap-orange">Business Support</h3>
              <ul className="space-y-2 text-gray-600">
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Payroll services</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Accounting</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Tax planning</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>,
    { title: 'Services - TAP Truckers Affiliate Program' }
  )
})

app.get('/webinar', (c) => {
  return c.render(
    <div>
      <Navigation />
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-8 text-gray-800">Weekly Webinar</h1>
          <div className="bg-gradient-to-r from-tap-orange to-tap-yellow text-white p-8 rounded-lg mb-8">
            <h2 className="text-3xl font-bold mb-4">Building Your Authority: A Roadmap to Success</h2>
            <p className="text-xl mb-6">Every Tuesday at 7 PM Eastern</p>
            <button className="bg-white text-tap-orange px-8 py-3 rounded-lg font-semibold hover:shadow-xl transition-all">
              Register Now
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-tap-orange">What We Cover</h3>
              <ul className="space-y-2 text-gray-600">
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Understanding your situation</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Understanding your numbers</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Why companies fail</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Ways to scale your business</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-tap-orange">Service Highlights</h3>
              <ul className="space-y-2 text-gray-600">
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Authority setup & compliance</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Insurance solutions</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>Factoring services</li>
                <li><i className="fas fa-check text-tap-orange mr-2"></i>ELD & trucking technology</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>,
    { title: 'Weekly Webinar - TAP Truckers Affiliate Program' }
  )
})

export default app
