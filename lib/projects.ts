export type ProjectGroup =
  | 'Mô phỏng'
  | 'Phần cứng'
  | 'Tự động hoá'
  | 'Nhúng & Web'
  | 'Xử lý tín hiệu';

export type Project = {
  id: number;
  slug: string;
  title: string;
  description: string;
  year: string;
  role: string;
  group: ProjectGroup;
  tags: string[];
  highlights: string[];
  summary: string;
};

export const projectGroups: ProjectGroup[] = [
  'Mô phỏng',
  'Phần cứng',
  'Tự động hoá',
  'Nhúng & Web',
  'Xử lý tín hiệu',
];

export const projects: Project[] = [
  {
    id: 1,
    slug: 'mo-phong-tan-nhiet',
    title: 'Mô phỏng tản nhiệt linh kiện điện tử',
    description:
      'Giải bài toán truyền nhiệt 2D bằng phương pháp sai phân hữu hạn trên Matlab, đánh giá phân bố nhiệt độ và hiệu quả cánh tản nhiệt.',
    year: '2026',
    role: 'Mô phỏng số & Phân tích dữ liệu',
    group: 'Mô phỏng',
    tags: ['Matlab', 'Mô phỏng', 'Data'],
    highlights: [
      'Mô hình hoá phương trình truyền nhiệt trạng thái dừng và quá độ',
      'So sánh 3 hình dạng cánh tản nhiệt nhôm theo diện tích bề mặt',
      'Xuất bản đồ nhiệt và đường đẳng nhiệt trực quan',
    ],
    summary:
      'Đồ án tập trung xây dựng lưới sai phân 2D cho đế tản nhiệt nhôm gắn trên linh kiện công suất. Kết quả cho thấy việc tối ưu khoảng cách giữa các lá nhôm giúp giảm đáng kể nhiệt độ đỉnh trong điều kiện đối lưu tự nhiên.',
  },
  {
    id: 2,
    slug: 'thiet-ke-pcb-dieu-khien',
    title: 'Thiết kế PCB bo mạch điều khiển trung tâm',
    description:
      'Vẽ sơ đồ nguyên lý (Schematic) và đi dây mạch in (PCB Layout) 2 lớp cho bộ điều khiển trung tâm, tối ưu khối nguồn và chống nhiễu.',
    year: '2026',
    role: 'Thiết kế phần cứng',
    group: 'Phần cứng',
    tags: ['Phần cứng', 'CAD', 'SnapMagic'],
    highlights: [
      'Thiết kế khối nguồn ổn áp tuyến tính và bảo vệ ngược cực',
      'Quản lý thư viện linh kiện chuẩn trên SnapMagic & CAD',
      'Kiểm tra lỗi DRC/ERC sạch trước khi xuất file Gerber',
    ],
    summary:
      'Bo mạch được thiết kế theo quy trình khép kín từ chọn linh kiện, kiểm tra footprint trên SnapMagic đến tách vùng mass analog/digital. Bản vẽ hoàn chỉnh đạt kiểm tra DRC/ERC và sẵn sàng gia công 2 lớp.',
  },
  {
    id: 3,
    slug: 'he-thong-phan-loai-plc',
    title: 'Hệ thống tự động phân loại bằng PLC',
    description:
      'Viết chương trình Ladder Logic điều khiển băng tải kết hợp cảm biến quang và xi-lanh khí nén để phân loại sản phẩm theo chiều cao.',
    year: '2025',
    role: 'Lập trình điều khiển tự động',
    group: 'Tự động hoá',
    tags: ['PLC', 'Tự động hoá'],
    highlights: [
      'Chu trình khởi động, dừng khẩn cấp (E-Stop) và đếm sản phẩm tự động',
      'Xử lý chống dội tín hiệu cảm biến khi băng tải chạy liên tục',
      'Mô phỏng kiểm chứng luồng trạng thái trước khi nạp PLC thật',
    ],
    summary:
      'Hệ thống sử dụng hai cảm biến quang đặt ở các cao độ khác nhau để nhận diện kích thước vật mẫu trên băng tải. Bộ điều khiển PLC phối hợp bộ định thời và xi-lanh đẩy giúp phân loại chính xác từng nhóm sản phẩm.',
  },
  {
    id: 4,
    slug: 'tram-quan-trac-moi-truong',
    title: 'Trạm quan trắc môi trường thời gian thực',
    description:
      'Đọc dữ liệu cảm biến nhiệt độ/ánh sáng từ vi điều khiển Arduino bằng C++, truyền về giao diện web hiển thị biểu đồ theo thời gian thực.',
    year: '2026',
    role: 'Nhúng & Giao diện Web',
    group: 'Nhúng & Web',
    tags: ['Web', 'C++', 'Arduino'],
    highlights: [
      'Lấy mẫu cảm biến LM35 và LDR ổn định theo chu kỳ cố định',
      'Giao tiếp dữ liệu có định dạng chuẩn để web vẽ đồ thị SVG',
      'Cảnh báo ngưỡng nhiệt độ vượt mức an toàn',
    ],
    summary:
      'Trạm đo thu thập điện áp tương tự từ cảm biến LM35 và quang trở LDR theo chu kỳ đều đặn, chuyển đổi sang đơn vị °C và lux trên vi điều khiển rồi trực quan hoá qua đồ thị SVG trên nền web.',
  },
  {
    id: 5,
    slug: 'loc-nhieu-tin-hieu-ecg',
    title: 'Thuật toán lọc nhiễu tín hiệu sinh học (ECG)',
    description:
      'Áp dụng bộ lọc thông dải Butterworth và Notch 50 Hz bằng Python để loại bỏ nhiễu lưới điện và trôi đường nền trên tín hiệu điện tâm đồ.',
    year: '2025',
    role: 'Xử lý tín hiệu số',
    group: 'Xử lý tín hiệu',
    tags: ['Python', 'Xử lý tín hiệu', 'Data'],
    highlights: [
      'Khử nhiễu tần số 50 Hz và trôi đường nền tần số thấp (< 0.5 Hz)',
      'Phát hiện đỉnh R giúp ước lượng nhịp tim tự động',
      'Đối chiếu phổ FFT trước và sau khi lọc',
    ],
    summary:
      'Chuỗi xử lý kết hợp lọc thông cao loại trôi đường nền do hô hấp và lọc chắn dải 50 Hz triệt nhiễu điện lưới, sau đó phát hiện chính xác phức bộ QRS để tính nhịp tim tức thời.',
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}