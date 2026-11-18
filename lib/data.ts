export type Review = {
  name: string
  cohort: string
  rating: number
  comment: string
}

export type Document = {
  id: string
  courseCode: string
  courseName: string
  major: string
  format: string
  title: string
  summary: string
  rating: number
  duration: string
  match: number
  objectives: string[]
  prerequisites: string[]
  reviews: Review[]
}

export const majors = ['Công nghệ thông tin', 'Khoa học dữ liệu', 'Kỹ thuật phần mềm']
export const formats = ['Giáo trình', 'Bài thực hành', 'Video']
export const suggestions = ['INT3306', 'INT2210', 'DAT2101']

export const documents: Document[] = [
  {
    id: 'html-css',
    courseCode: 'INT3306',
    courseName: 'Phát triển ứng dụng Web',
    major: 'Công nghệ thông tin',
    format: 'Giáo trình',
    title: 'Nền tảng Web hiện đại: HTML & CSS',
    summary:
      'Tài liệu nhập môn có ví dụ trực quan về semantic HTML, box model, Flexbox và responsive design.',
    rating: 4.7,
    duration: '4–5 giờ',
    match: 98,
    objectives: [
      'Xây dựng cấu trúc trang có ngữ nghĩa',
      'Tạo bố cục responsive với Flexbox và Grid',
      'Áp dụng accessibility cơ bản',
    ],
    prerequisites: ['Biết sử dụng máy tính và trình duyệt', 'Không yêu cầu kinh nghiệm lập trình'],
    reviews: [
      {
        name: 'Minh Anh',
        cohort: 'K66 CNTT',
        rating: 4.8,
        comment: 'Trình bày rất rõ, phần Flexbox giúp mình sửa được bài thực hành ngay.',
      },
      {
        name: 'Quốc Bảo',
        cohort: 'K65 CNTT',
        rating: 4.6,
        comment: 'Phù hợp để bắt đầu, ví dụ ngắn và dễ làm theo.',
      },
    ],
  },
  {
    id: 'javascript-12',
    courseCode: 'INT3306',
    courseName: 'Phát triển ứng dụng Web',
    major: 'Công nghệ thông tin',
    format: 'Bài thực hành',
    title: 'JavaScript cốt lõi qua 12 bài tập',
    summary: 'Chuỗi bài tập có hướng dẫn về biến, hàm, mảng, object, DOM và xử lý sự kiện.',
    rating: 4.7,
    duration: '6–8 giờ',
    match: 94,
    objectives: [
      'Nắm vững cú pháp và kiểu dữ liệu cơ bản',
      'Thao tác DOM và xử lý sự kiện',
      'Tổ chức mã thành các hàm tái sử dụng',
    ],
    prerequisites: ['Đã biết HTML & CSS cơ bản', 'Có trình soạn thảo mã như VS Code'],
    reviews: [
      {
        name: 'Thu Hà',
        cohort: 'K66 KTPM',
        rating: 4.7,
        comment: 'Bài tập tăng dần độ khó, có lời giải để đối chiếu.',
      },
    ],
  },
  {
    id: 'react-first-app',
    courseCode: 'INT3306',
    courseName: 'Phát triển ứng dụng Web',
    major: 'Kỹ thuật phần mềm',
    format: 'Video',
    title: 'React thực chiến: Xây dựng ứng dụng đầu tiên',
    summary: 'Khóa học ngắn hướng dẫn component, props, state và cách tổ chức một ứng dụng React.',
    rating: 4.5,
    duration: '5 giờ',
    match: 89,
    objectives: [
      'Hiểu component, props và state',
      'Dùng hooks useState và useEffect',
      'Tổ chức thư mục cho một ứng dụng nhỏ',
    ],
    prerequisites: ['Thành thạo JavaScript cơ bản', 'Biết dùng npm'],
    reviews: [
      {
        name: 'Đức Long',
        cohort: 'K65 KTPM',
        rating: 4.5,
        comment: 'Video ngắn gọn, nên xem kèm tài liệu chính thức của React.',
      },
    ],
  },
  {
    id: 'data-structures-map',
    courseCode: 'INT2210',
    courseName: 'Cấu trúc dữ liệu và giải thuật',
    major: 'Công nghệ thông tin',
    format: 'Giáo trình',
    title: 'Bản đồ tư duy Cấu trúc dữ liệu',
    summary: 'Tổng quan trực quan về mảng, danh sách liên kết, stack, queue, tree và graph.',
    rating: 4.9,
    duration: '3 giờ',
    match: 96,
    objectives: [
      'Phân biệt các cấu trúc dữ liệu tuyến tính và phi tuyến',
      'Chọn cấu trúc phù hợp cho từng bài toán',
      'Ước lượng độ phức tạp thao tác cơ bản',
    ],
    prerequisites: ['Biết một ngôn ngữ lập trình bất kỳ'],
    reviews: [
      {
        name: 'Lan Phương',
        cohort: 'K66 CNTT',
        rating: 4.9,
        comment: 'Ôn thi giữa kỳ rất nhanh nhờ bản đồ tư duy này.',
      },
    ],
  },
  {
    id: 'python-data',
    courseCode: 'DAT2101',
    courseName: 'Nhập môn Khoa học dữ liệu',
    major: 'Khoa học dữ liệu',
    format: 'Bài thực hành',
    title: 'Phân tích dữ liệu với Python & Pandas',
    summary: 'Notebook thực hành đọc, làm sạch và trực quan hóa dữ liệu thực tế bằng Pandas.',
    rating: 4.6,
    duration: '5–6 giờ',
    match: 92,
    objectives: [
      'Đọc và làm sạch dữ liệu dạng bảng',
      'Nhóm, tổng hợp và lọc dữ liệu',
      'Vẽ biểu đồ cơ bản với Matplotlib',
    ],
    prerequisites: ['Biết Python cơ bản'],
    reviews: [
      {
        name: 'Hoàng Nam',
        cohort: 'K66 KHDL',
        rating: 4.6,
        comment: 'Dữ liệu mẫu thực tế, làm xong là có thể áp dụng vào bài tập lớn.',
      },
    ],
  },
]

export const featuredIds = ['html-css', 'javascript-12', 'data-structures-map']

export function getDocument(id: string) {
  return documents.find((doc) => doc.id === id)
}

export function searchDocuments({
  q,
  major,
  format,
}: {
  q?: string
  major?: string
  format?: string
}) {
  const query = q?.trim().toLowerCase() ?? ''
  return documents.filter((doc) => {
    const matchesQuery =
      !query ||
      [doc.courseCode, doc.courseName, doc.title, doc.summary].some((field) =>
        field.toLowerCase().includes(query),
      )
    const matchesMajor = !major || doc.major === major
    const matchesFormat = !format || doc.format === format
    return matchesQuery && matchesMajor && matchesFormat
  })
}
