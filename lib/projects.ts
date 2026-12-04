export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: 'do-pho-quang-hoc',
    title: 'Đo phổ quang học',
    description: 'Ứng dụng thu thập và phân tích dữ liệu phổ quang học bằng Python.',
    tags: ['python', 'data'],
  },
  {
    slug: 'portfolio',
    title: 'Portfolio cá nhân',
    description: 'HTML, CSS, JS, React, Next.js',
    tags: ['web', 'css'],
  },
  {
    slug: 'dashboard-nhiet-do',
    title: 'Dashboard nhiệt độ',
    description: 'Hệ thống theo dõi nhiệt độ thời gian thực qua giao diện web.',
    tags: ['web', 'data'],
  },
  {
    slug: 'mo-phong-con-lac',
    title: 'Mô phỏng con lắc',
    description: 'Chương trình mô phỏng dao động cơ học bằng thuật toán số.',
    tags: ['python'],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}