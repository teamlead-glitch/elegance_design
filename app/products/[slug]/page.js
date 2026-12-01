import { notFound } from 'next/navigation';
import { PRODUCTS, getProduct } from '@/lib/data';
import ProductDetail from './ProductDetail';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getProduct(params.slug);
  return { title: p ? p.name : 'Product' };
}

export default function Page({ params }) {
  if (!getProduct(params.slug)) notFound();
  return <ProductDetail slug={params.slug} />;
}
