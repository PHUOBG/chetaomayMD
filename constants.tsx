
import React from 'react';
import { Settings, ShieldCheck, Zap, Truck, Mail, Phone, MapPin } from 'lucide-react';
import { Product, BlogPost, ValueProp } from './types';

export const COLORS = {
  primary: '#0072bc', // Blue từ logo Thiên Phú
  // Note: brand name updated to MInh Đức in UI
  accent: '#ed1c24',  // Red từ topbar
  textDark: '#333333',
  bgLight: '#f4f4f4'
};

export const NAV_LINKS = [
  { name: 'TRANG CHỦ', href: '#home' },
  { name: 'VỀ CHÚNG TÔI', href: '#about' },
  { name: 'SẢN PHẨM', href: '#products' },
  { name: 'QUY TRÌNH SẢN XUẤT', href: '#process' },
  { name: 'DỰ ÁN HOÀN THÀNH', href: '#projects' },
  { name: 'TIN TỨC', href: '#blog' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Máy Chiết Rót Tự Động',
    description: 'Hệ thống chiết rót định lượng chính xác cao cho ngành thực phẩm.',
    image: 'https://picsum.photos/seed/machine1/400/400',
    category: 'Dây chuyền sản xuất'
  },
  {
    id: 2,
    name: 'Máy Đóng Gói Nằm Ngang',
    description: 'Tốc độ cao, đường hàn chắc chắn, phù hợp nhiều loại bao bì.',
    image: 'https://picsum.photos/seed/machine2/400/400',
    category: 'Máy đóng gói'
  },
  {
    id: 3,
    name: 'Máy Dán Nhãn Decal',
    description: 'Dán nhãn chính xác trên chai tròn, chai dẹt, hũ nhựa.',
    image: 'https://picsum.photos/seed/machine3/400/400',
    category: 'Máy ngành dược'
  },
  {
    id: 4,
    name: 'Bồn Khuấy Trộn Gia Nhiệt',
    description: 'Chất liệu Inox 316, đảm bảo tiêu chuẩn vệ sinh an toàn.',
    image: 'https://picsum.photos/seed/machine4/400/400',
    category: 'Thiết bị nhũ hóa'
  }
];

export const CORE_VALUES: ValueProp[] = [
  {
    id: 1,
    title: 'Công Nghệ Nhật Bản',
    description: 'Sử dụng linh kiện và quy trình chế tạo tiêu chuẩn quốc tế.',
    icon: 'Zap'
  },
  {
    id: 2,
    title: 'Bảo Hành 24 Tháng',
    description: 'Dịch vụ hậu mãi tận tâm, xử lý sự cố trong vòng 2h.',
    icon: 'ShieldCheck'
  },
  {
    id: 3,
    title: 'Giá Gốc Tại Xưởng',
    description: 'Sản xuất trực tiếp không qua trung gian, tối ưu chi phí.',
    icon: 'Settings'
  }
];

export const ADVANTAGES = [
  { title: 'Kỹ thuật tay nghề cao', desc: 'Đội ngũ kỹ sư giàu kinh nghiệm thực chiến.' },
  { title: 'Bàn giao đúng tiến độ', desc: 'Quy trình sản xuất khép kín, quản lý chặt chẽ.' },
  { title: 'Hỗ trợ kỹ thuật trọn đời', desc: 'Luôn đồng hành cùng khách hàng trong suốt quá trình sử dụng.' },
  { title: 'Linh kiện sẵn có', desc: 'Kho linh kiện thay thế luôn đầy đủ, chính hãng.' }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'Công nghệ đóng gói hút chân không mới nhất',
    summary: 'Giải pháp bảo quản thực phẩm hiệu quả cho các doanh nghiệp vừa và nhỏ.',
    date: '20/05/2024',
    image: 'https://picsum.photos/seed/tech1/600/400'
  },
  {
    id: 2,
    title: 'Tại sao nên tự động hóa dây chuyền sản xuất?',
    summary: 'Phân tích lợi ích kinh tế khi đầu tư vào hệ thống máy móc tự động.',
    date: '18/05/2024',
    image: 'https://picsum.photos/seed/tech2/600/400'
  },
  {
    id: 3,
    title: 'MInh Đức bàn giao máy chiết rót tại Long An',
    summary: 'Dự án thành công giúp khách hàng tăng 200% năng suất sản xuất.',
    date: '15/05/2024',
    image: 'https://picsum.photos/seed/tech3/600/400'
  }
];

export const PARTNER_LOGOS = [
  'https://picsum.photos/seed/logo1/120/60?grayscale',
  'https://picsum.photos/seed/logo2/120/60?grayscale',
  'https://picsum.photos/seed/logo3/120/60?grayscale',
  'https://picsum.photos/seed/logo4/120/60?grayscale',
  'https://picsum.photos/seed/logo5/120/60?grayscale',
  'https://picsum.photos/seed/logo6/120/60?grayscale',
];
