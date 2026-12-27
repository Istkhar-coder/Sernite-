
export const services = [
  ['web-development', 'Web Development', 'Business websites and web applications built around your goals.'],
  ['software-development', 'Software Development', 'Custom portals and workflow automation for daily operations.'],
  ['mobile-app-development', 'Mobile App Development', 'Native and cross-platform apps, from planning to upkeep.'],
  ['android-app-development', 'Android App Development', 'Apps that work well across many Android devices.'],
  ['ios-app-development', 'iOS App Development', 'Polished apps for iPhone and iPad.'],
  ['cloud-computing', 'Cloud Computing', 'Hosting, migration and scaling for your applications.'],
  ['ai-machine-learning', 'AI & Machine Learning', 'Chatbots, automation and data-driven applications.'],
  ['ui-ux-design', 'UI/UX Design', 'Research, wireframes and prototypes people find easy to use.'],
  ['ecommerce-development', 'E-commerce Development', 'Online stores with catalogue, cart and checkout.'],
  ['crm-erp-development', 'CRM & ERP Development', 'Systems for sales, inventory and reporting.'],
].map(([slug, name, summary]) => ({ slug, name, summary }));

export const pending = [
  ['about', 'About Us'], ['industries', 'Industries We Serve'], ['portfolio', 'Our Portfolio'],
  ['case-studies', 'Case Studies'], ['projects', 'Our Projects'], ['team', 'Our Team'],
  ['careers', 'Careers'], ['blog', 'Blog'], ['blog/:slug', 'Blog Details'],
  ['testimonials', 'Testimonials'], ['faq', 'FAQ'], ['quote', 'Request a Quote'],
  ['register', 'Register'], ['login', 'Login'], ['dashboard', 'User Dashboard'],
  ['admin', 'Admin Dashboard'], ['admin/inquiries', 'Manage Inquiries'],
];
