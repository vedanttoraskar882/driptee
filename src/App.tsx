import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { CartProvider } from '@/context/CartContext';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';
import { CollectionsPage } from '@/pages/CollectionsPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { CartPage } from '@/pages/CartPage';
import { WorkWithUsPage } from '@/pages/WorkWithUsPage';
import { AboutPage } from '@/pages/AboutPage';
import { TrackOrderPage } from '@/pages/TrackOrderPage';
import { ContactPage } from '@/pages/ContactPage';
import { PlaceholderPolicyPage, ShippingPolicyPage } from '@/pages/PoliciesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<CollectionsPage forcedSlug="all" />} />
        <Route path="/collections" element={<Navigate to="/collections/all" replace />} />
        <Route path="/collections/:slug" element={<CollectionsPage />} />
        <Route path="/products/:handle" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/pages/work-with-us" element={<WorkWithUsPage />} />
        <Route path="/custom-gifting" element={<Navigate to="/pages/work-with-us" replace />} />
        <Route path="/pages/our-story" element={<AboutPage />} />
        <Route path="/pages/design-philosophy" element={<Navigate to="/pages/our-story" replace />} />
        <Route path="/about" element={<Navigate to="/pages/our-story" replace />} />
        <Route path="/track-order" element={<TrackOrderPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/policies/shipping" element={<ShippingPolicyPage />} />
        <Route
          path="/policies/returns"
          element={
            <PlaceholderPolicyPage
              title="Returns & Refunds"
              note="Your Returns & Refunds policy document was not included in the supplied brand assets. Note that the Shipping & Delivery PDF specifies that transit-damage claims require a continuous, unedited unboxing video within 24 hours of delivery."
            />
          }
        />
        <Route
          path="/policies/privacy"
          element={
            <PlaceholderPolicyPage
              title="Privacy Policy"
              note="Your Privacy Policy document was not included in the supplied brand assets. Once finalized (or generated via Shopify Legal Policies), it can be added directly here."
            />
          }
        />
        <Route
          path="/policies/terms"
          element={
            <PlaceholderPolicyPage
              title="Terms & Conditions"
              note="Your Terms & Conditions document was not included in the supplied brand assets. Once finalized (or generated via Shopify Legal Policies), it can be added directly here."
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </BrowserRouter>
      </CartProvider>
    </MotionConfig>
  );
}
