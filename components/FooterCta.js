'use client';
import Link from 'next/link';
import Icon from './Icon';
import { useStore } from './store';

// Register / Login buttons in the footer band — only for visitors who aren't logged in.
export default function FooterCta() {
  const { isApproved } = useStore();
  if (isApproved) return null;
  return (
    <div className="row wrap">
      <Link href="/register/" className="btn btn-inverse btn-lg">
        <Icon name="user-plus" size={18} /> Register Your Shop
      </Link>
      <Link href="/login/" className="btn btn-outline-inverse btn-lg">Login</Link>
    </div>
  );
}
