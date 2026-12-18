import {
  ArrowLeftRight,
  Award,
  Baby,
  BookOpen,
  Briefcase,
  Building2,
  Car,
  Coffee,
  Coins,
  CreditCard,
  Dumbbell,
  Film,
  Fuel,
  Gamepad2,
  Gift,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Home,
  Landmark,
  Laptop,
  MoreHorizontal,
  Music,
  PawPrint,
  Plane,
  Receipt,
  RotateCcw,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Tag,
  TrendingUp,
  Utensils,
  Vault,
  Wallet,
  Wifi,
  Zap,
} from 'lucide-react';
import { IconKey } from '../types/finance';

interface CategoryIconProps {
  icon: IconKey;
  className?: string;
}

export function CategoryIcon({ icon, className = 'w-4 h-4' }: CategoryIconProps) {
  switch (icon) {
    case 'utensils':
      return <Utensils className={className} />;
    case 'coffee':
      return <Coffee className={className} />;
    case 'car':
      return <Car className={className} />;
    case 'fuel':
      return <Fuel className={className} />;
    case 'shopping-bag':
      return <ShoppingBag className={className} />;
    case 'shopping-cart':
      return <ShoppingCart className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'wifi':
      return <Wifi className={className} />;
    case 'film':
      return <Film className={className} />;
    case 'gamepad-2':
      return <Gamepad2 className={className} />;
    case 'music':
      return <Music className={className} />;
    case 'heart-pulse':
      return <HeartPulse className={className} />;
    case 'graduation-cap':
      return <GraduationCap className={className} />;
    case 'book-open':
      return <BookOpen className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'building-2':
      return <Building2 className={className} />;
    case 'plane':
      return <Plane className={className} />;
    case 'dumbbell':
      return <Dumbbell className={className} />;
    case 'baby':
      return <Baby className={className} />;
    case 'paw-print':
      return <PawPrint className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'credit-card':
      return <CreditCard className={className} />;
    case 'receipt':
      return <Receipt className={className} />;
    case 'hand-heart':
      return <HandHeart className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'store':
      return <Store className={className} />;
    case 'laptop':
      return <Laptop className={className} />;
    case 'trending-up':
      return <TrendingUp className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'gift':
      return <Gift className={className} />;
    case 'coins':
      return <Coins className={className} />;
    case 'rotate-ccw':
      return <RotateCcw className={className} />;
    case 'wallet':
      return <Wallet className={className} />;
    case 'landmark':
      return <Landmark className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'piggy-bank':
      return <Vault className={className} />;
    case 'tag':
      return <Tag className={className} />;
    case 'arrow-left-right':
      return <ArrowLeftRight className={className} />;
    case 'more-horizontal':
    default:
      return <MoreHorizontal className={className} />;
  }
}

const KEYWORD_ICON_RULES: Array<{ keywords: string[]; icon: IconKey }> = [
  { keywords: ['kopi', 'cafe', 'kafe', 'boba', 'minum', 'nongkrong', 'snack', 'jajan'], icon: 'coffee' },
  { keywords: ['makan', 'resto', 'warung', 'sarapan', 'siang', 'malam', 'kuliner', 'dapur'], icon: 'utensils' },
  { keywords: ['bensin', 'bbm', 'pertalite', 'pertamax', 'solar', 'parkir', 'tol'], icon: 'fuel' },
  { keywords: ['transport', 'ojol', 'gojek', 'grab', 'taxi', 'kereta', 'bus', 'motor', 'mobil', 'servis'], icon: 'car' },
  { keywords: ['grosir', 'pasar', 'supermarket', 'minimarket', 'sayur', 'sembako', 'harian'], icon: 'shopping-cart' },
  { keywords: ['belanja', 'baju', 'sepatu', 'shopee', 'tokopedia', 'fashion', 'mall'], icon: 'shopping-bag' },
  { keywords: ['listrik', 'pln', 'air', 'pdam', 'gas', 'token', 'utilitas'], icon: 'zap' },
  { keywords: ['wifi', 'internet', 'pulsa', 'kuota', 'indihome', 'paket data', 'seluler'], icon: 'wifi' },
  { keywords: ['pajak', 'bpjs', 'tagihan', 'iuran', 'administrasi', 'admin'], icon: 'receipt' },
  { keywords: ['cicil', 'kredit', 'kpr', 'paylater', 'angsuran', 'kartu'], icon: 'credit-card' },
  { keywords: ['sewa', 'kos', 'kontrak', 'rumah', 'hunian', 'properti'], icon: 'home' },
  { keywords: ['apartemen', 'gedung', 'kantor', 'ruko', 'aset'], icon: 'building-2' },
  { keywords: ['travel', 'libur', 'wisata', 'pesawat', 'tiket', 'hotel', 'mudik'], icon: 'plane' },
  { keywords: ['gym', 'olahraga', 'fitness', 'futsal', 'lari', 'renang', 'sepeda'], icon: 'dumbbell' },
  { keywords: ['anak', 'bayi', 'susu', 'popok', 'keluarga', 'ortu', 'orang tua'], icon: 'baby' },
  { keywords: ['kucing', 'anjing', 'pet', 'hewan', 'peliharaan'], icon: 'paw-print' },
  { keywords: ['skincare', 'salon', 'potong rambut', 'kosmetik', 'perawatan', 'laundry'], icon: 'sparkles' },
  { keywords: ['game', 'steam', 'topup', 'voucher', 'playstation'], icon: 'gamepad-2' },
  { keywords: ['musik', 'spotify', 'konser', 'lagu'], icon: 'music' },
  { keywords: ['film', 'netflix', 'bioskop', 'nonton', 'hiburan', 'langganan', 'youtube'], icon: 'film' },
  { keywords: ['obat', 'dokter', 'klinik', 'rumah sakit', 'sehat', 'kesehatan', 'vitamin'], icon: 'heart-pulse' },
  { keywords: ['buku', 'novel', 'majalah', 'bacaan'], icon: 'book-open' },
  { keywords: ['sekolah', 'kuliah', 'kursus', 'les', 'pendidikan', 'spp', 'seminar'], icon: 'graduation-cap' },
  { keywords: ['zakat', 'sedekah', 'infaq', 'donasi', 'sosial', 'amal'], icon: 'hand-heart' },
  { keywords: ['gaji', 'upah', 'honor', 'salary'], icon: 'briefcase' },
  { keywords: ['toko', 'usaha', 'jualan', 'dagang', 'bisnis', 'omzet', 'penjualan'], icon: 'store' },
  { keywords: ['freelance', 'proyek', 'project', 'remote', 'desain', 'koding'], icon: 'laptop' },
  { keywords: ['investasi', 'saham', 'reksadana', 'dividen', 'kripto', 'emas', 'bunga'], icon: 'trending-up' },
  { keywords: ['bonus', 'thr', 'insentif', 'komisi', 'prestasi'], icon: 'award' },
  { keywords: ['hadiah', 'kado', 'cashback', 'angpao', 'giveaway'], icon: 'gift' },
  { keywords: ['refund', 'kembali', 'pengembalian', 'retur'], icon: 'rotate-ccw' },
  { keywords: ['tabung', 'celengan', 'dana darurat'], icon: 'piggy-bank' },
  { keywords: ['koin', 'uang', 'receh', 'kas'], icon: 'coins' },
];

export function suggestIconForCategoryName(name: string, type: 'income' | 'expense' = 'expense'): IconKey {
  const lower = name.trim().toLowerCase();
  if (lower) {
    for (const rule of KEYWORD_ICON_RULES) {
      if (rule.keywords.some((kw) => lower.includes(kw))) {
        return rule.icon;
      }
    }
  }
  return type === 'income' ? 'briefcase' : 'shopping-bag';
}
