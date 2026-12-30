import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import About from './About';
import AdminDashboard from './features/admin/pages/AdminDashboard';
import AdminLayout from './features/admin/layouts/AdminLayout';
import InquiryDetailsPage from './features/admin/pages/InquiryDetailsPage';
import InquiriesPage from './features/admin/pages/InquiriesPage';
import { AuthProvider } from './features/auth/context/AuthProvider';
import RequireAuth from './features/auth/guards/RequireAuth';
import LoginPage from './features/auth/pages/LoginPage';
import SignupPage from './features/auth/pages/SignupPage';
import Careers from './Careers';
import Home from './Home';
import Portfolio from './Portfolio';
import { BlogDetails, BlogListing } from './Blog';
import { Services, ServiceDetail } from './Services';
import Contact from './Contact';
import Quote from './Quote';
import UserDashboard from './features/user/pages/UserDashboard';
import UserLayout from './features/user/layouts/UserLayout';
import { pending } from './data';

const Soon = ({ title }) => (
  <section className="space-y-4 px-[5%] py-14 md:py-16">
    <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
    <p className="text-slate-600">This page is not built yet.</p>
  </section>
);

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="admin/login" element={<LoginPage role="admin" />} />
          <Route path="register" element={<SignupPage />} />
          <Route element={<RequireAuth />}>
            <Route path="about" element={<About />} />
            <Route path="careers" element={<Careers />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="blog" element={<BlogListing />} />
            <Route path="blog/:slug" element={<BlogDetails />} />
            <Route path="contact" element={<Contact />} />
            <Route path="quote" element={<Quote />} />
            {pending.map(([path, title]) => <Route key={path} path={path} element={<Soon title={title} />} />)}
            <Route path="*" element={<Soon title="Page not found" />} />
          </Route>
          <Route element={<RequireAuth role="admin" />}>
            <Route element={<AdminLayout />}>
              <Route path="admin" element={<AdminDashboard />} />
              <Route path="admin/inquiries" element={<InquiriesPage />} />
              <Route path="admin/inquiries/:id" element={<InquiryDetailsPage />} />
            </Route>
          </Route>
          <Route element={<RequireAuth role="user" />}>
            <Route path="dashboard" element={<UserLayout />}>
              <Route index element={<UserDashboard />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}
