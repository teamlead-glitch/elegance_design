import {
  Search, ShoppingBag, Menu, X, ArrowRight, ArrowLeft, Flame, CupSoda, Cherry, Check, Minus, Plus, Trash2,
  Phone, Mail, MapPin, Leaf, ShieldCheck, Truck, BadgePercent, UserPlus, ClipboardCheck, PackageCheck, Clock,
  Eye, EyeOff, KeyRound, ChevronDown, Sparkles, Copy, Info, AlertTriangle, Store, LayoutGrid, LogOut, Navigation,
  IndianRupee, ChevronRight, Pencil,
} from 'lucide-react';

const MAP = {
  search: Search, bag: ShoppingBag, menu: Menu, x: X, 'arrow-right': ArrowRight, 'arrow-left': ArrowLeft,
  flame: Flame, cup: CupSoda, cherry: Cherry, check: Check, minus: Minus, plus: Plus, trash: Trash2,
  phone: Phone, mail: Mail, pin: MapPin, leaf: Leaf, shield: ShieldCheck, truck: Truck, offer: BadgePercent,
  'user-plus': UserPlus, clipboard: ClipboardCheck, package: PackageCheck, clock: Clock, eye: Eye, 'eye-off': EyeOff,
  key: KeyRound, 'chevron-down': ChevronDown, sparkles: Sparkles, copy: Copy, info: Info, alert: AlertTriangle,
  store: Store, grid: LayoutGrid, logout: LogOut, navigate: Navigation, rupee: IndianRupee, 'chevron-right': ChevronRight, pencil: Pencil,
};

export default function Icon({ name, size = 18, strokeWidth = 1.75, ...rest }) {
  const C = MAP[name];
  if (!C) return null;
  return <C size={size} strokeWidth={strokeWidth} aria-hidden="true" {...rest} />;
}

export function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4.1 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z" />
    </svg>
  );
}
