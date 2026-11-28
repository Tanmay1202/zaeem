import { lazy, Suspense, useEffect, useMemo, type ReactNode } from 'react';
import { ReceiptText } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useWhatsAppOrdering } from '../lib/useWhatsAppOrdering';
import { useBillStore } from '../store/billStore';
import { Footer } from './Footer';
import { Header } from './Header';

const LazyBillDrawer = lazy(() =>
  import('./BillDrawer').then((mod) => ({ default: mod.BillDrawer }))
);

export function SiteLayout({ children }: { children: ReactNode }) {
  const items = useBillStore((s) => s.items);
  const isOpen = useBillStore((s) => s.isOpen);
  const openDrawer = useBillStore((s) => s.openDrawer);
  const { orderGeneralWhatsApp } = useWhatsAppOrdering();
  const { pathname, hash } = useLocation();

  const billCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-rice text-ink">
      <Header
        billCount={billCount}
        onOpenBill={openDrawer}
        onOrderWhatsApp={orderGeneralWhatsApp}
      />

      <main className="flex-1">{children}</main>

      <Footer onOrderWhatsApp={orderGeneralWhatsApp} />

      {/* Mobile sticky bill bar once items are added */}
      {billCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/15 bg-rice/95 p-3 backdrop-blur-sm md:hidden">
          <button
            type="button"
            onClick={openDrawer}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-chilli px-4 py-3 font-sans text-sm font-semibold text-white shadow-sm cursor-pointer"
          >
            <ReceiptText className="h-4 w-4" aria-hidden="true" />
            <span>View bill ({billCount})</span>
          </button>
        </div>
      )}

      {isOpen && (
        <Suspense fallback={null}>
          <LazyBillDrawer />
        </Suspense>
      )}
    </div>
  );
}
