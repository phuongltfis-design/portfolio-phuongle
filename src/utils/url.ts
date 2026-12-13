/**
 * Ghép đường dẫn nội bộ với `base` của site (vd. '/portfolio-phuongle').
 * Luôn dùng hàm này cho link nội bộ để site chạy đúng cả ở gốc tên miền lẫn thư mục con.
 * withBase('/works/') → '/portfolio-phuongle/works/'
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}
