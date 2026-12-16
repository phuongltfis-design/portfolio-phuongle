import { withBase } from '../utils/url';

/**
 * Thông tin chung của website. Sửa tại đây để cập nhật toàn bộ trang.
 * Các giá trị có ghi PLACEHOLDER cần được thay bằng thông tin thật.
 */
export const site = {
  name: 'Phuong Le',
  brand: 'PULEE',
  title: 'Phuong Le — UI/UX & Interaction Designer',
  description:
    'Portfolio of Phuong Le, a designer specializing in UI/UX and Interaction Design.',
  roles: ['Website', 'Applications', 'Mobile', 'Designer'],
  email: 'phuonglt.faic@gmail.com',
  // CV trên Google Drive (người dùng cung cấp 16/12) — mở tab mới
  cv: 'https://drive.google.com/file/d/1hyfCfm7rt4dGQ8uf061d-izwrAQ5LStD/view?usp=sharing' as string | null,
  socials: [
    { label: 'Behance', icon: 'behance', href: 'https://www.behance.net/phuonglt397' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/phuong-le-081990224/' },
    { label: 'Dribbble', icon: 'dribbble', href: 'https://dribbble.com/PhuongLe' },
  ],
  nav: [
    { label: 'Home', href: withBase('/') },
    { label: 'Works', href: withBase('/works/') },
    { label: 'About', href: withBase('/about/') },
    { label: 'Contact', href: withBase('/contact/') },
  ],
} as const;

export type SocialIcon = (typeof site.socials)[number]['icon'];
