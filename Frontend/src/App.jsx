import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Home from './Home';
import { Services, ServiceDetail } from './Services';
import Contact from './Contact';
import { pending } from './data';

const Soon = ({ title }) => (
  <section className="space-y-4 px-[5%] py-14 md:py-16">
    <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
    <p className="text-slate-600">This page is not built yet.</p>
  </section>
);

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="contact" element={<Contact />} />
        {pending.map(([path, title]) => <Route key={path} path={path} element={<Soon title={title} />} />)}
        <Route path="*" element={<Soon title="Page not found" />} />
      </Route>
    </Routes>
  );
}
