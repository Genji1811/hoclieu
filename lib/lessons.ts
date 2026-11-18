export type LessonSection = {
  heading: string
  body: string
  code?: string
}

export type Lesson = {
  id: string
  title: string
  duration: string
  summary: string
  sections: LessonSection[]
  keyPoints: string[]
  exercise: string
}

export const lessonsByDocument: Record<string, Lesson[]> = {
  'html-css': [
    {
      id: 'semantic-html',
      title: 'Cấu trúc trang với Semantic HTML',
      duration: '45 phút',
      summary: 'Dùng đúng thẻ để trình duyệt, công cụ tìm kiếm và trình đọc màn hình hiểu nội dung.',
      sections: [
        {
          heading: 'Vì sao cần thẻ ngữ nghĩa?',
          body: 'Thẻ như header, nav, main, article và footer mô tả vai trò của từng vùng nội dung. Nhờ vậy, người dùng trình đọc màn hình có thể nhảy nhanh tới phần chính, còn mã nguồn cũng dễ đọc hơn so với việc dùng div ở mọi nơi.',
        },
        {
          heading: 'Khung trang cơ bản',
          body: 'Một trang thường có phần đầu, vùng điều hướng, nội dung chính duy nhất và phần chân trang.',
          code: '<header>\n  <nav>...</nav>\n</header>\n<main>\n  <article>\n    <h1>Tiêu đề bài viết</h1>\n    <p>Nội dung...</p>\n  </article>\n</main>\n<footer>...</footer>',
        },
      ],
      keyPoints: [
        'Mỗi trang chỉ nên có một thẻ main',
        'Tiêu đề h1–h6 phải theo đúng thứ bậc',
        'Ưu tiên button cho hành động, a cho điều hướng',
      ],
      exercise: 'Viết lại một trang profile đơn giản chỉ dùng thẻ ngữ nghĩa, không dùng div.',
    },
    {
      id: 'box-model',
      title: 'Box model và đơn vị đo',
      duration: '50 phút',
      summary: 'Hiểu content, padding, border, margin và cách box-sizing thay đổi kích thước phần tử.',
      sections: [
        {
          heading: 'Bốn lớp của một hộp',
          body: 'Mọi phần tử là một hộp gồm content, padding, border và margin. Mặc định, width chỉ tính phần content nên padding và border sẽ làm hộp to ra ngoài dự kiến.',
        },
        {
          heading: 'Dùng box-sizing: border-box',
          body: 'Đặt border-box cho toàn trang giúp width bao gồm cả padding và border, việc tính bố cục trở nên dễ đoán hơn.',
          code: '*, *::before, *::after {\n  box-sizing: border-box;\n}',
        },
      ],
      keyPoints: [
        'Margin dọc giữa hai khối có thể bị gộp (margin collapse)',
        'Dùng rem cho cỡ chữ, % hoặc fr cho bố cục',
        'DevTools hiển thị box model trực quan',
      ],
      exercise: 'Tạo một thẻ card rộng 320px có padding 24px và border 1px, đảm bảo tổng chiều rộng vẫn là 320px.',
    },
    {
      id: 'flexbox',
      title: 'Bố cục một chiều với Flexbox',
      duration: '60 phút',
      summary: 'Căn chỉnh, phân bổ khoảng trống và sắp xếp phần tử theo hàng hoặc cột.',
      sections: [
        {
          heading: 'Trục chính và trục phụ',
          body: 'flex-direction xác định trục chính. justify-content căn theo trục chính, align-items căn theo trục phụ. Nắm rõ hai trục này là chìa khóa để dùng Flexbox.',
        },
        {
          heading: 'Thanh điều hướng phổ biến',
          body: 'Logo nằm bên trái, menu bên phải và căn giữa theo chiều dọc.',
          code: '.navbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}',
        },
      ],
      keyPoints: [
        'Dùng gap thay vì margin giữa các phần tử con',
        'flex: 1 giúp phần tử chiếm phần không gian còn lại',
        'flex-wrap: wrap cho phép xuống dòng khi hẹp',
      ],
      exercise: 'Dựng thanh điều hướng có logo, 3 liên kết và nút đăng nhập, tự xuống dòng trên màn hình nhỏ.',
    },
    {
      id: 'responsive',
      title: 'Responsive design và Grid',
      duration: '70 phút',
      summary: 'Thiết kế mobile-first, dùng media query và CSS Grid để tạo lưới linh hoạt.',
      sections: [
        {
          heading: 'Mobile-first',
          body: 'Viết CSS cho màn hình nhỏ trước, sau đó dùng min-width để bổ sung cho màn hình lớn. Cách này giữ mã gọn và ưu tiên trải nghiệm di động.',
        },
        {
          heading: 'Lưới tự co giãn',
          body: 'Kết hợp auto-fit và minmax() để số cột tự thay đổi theo chiều rộng mà không cần nhiều breakpoint.',
          code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n}',
        },
      ],
      keyPoints: [
        'Luôn thêm thẻ meta viewport',
        'Grid cho bố cục hai chiều, Flexbox cho một chiều',
        'Kiểm tra ở nhiều kích thước bằng DevTools',
      ],
      exercise: 'Tạo trang danh sách sản phẩm hiển thị 1 cột trên điện thoại và 3–4 cột trên máy tính.',
    },
  ],
  'javascript-12': [
    {
      id: 'variables-types',
      title: 'Bài 1–3: Biến và kiểu dữ liệu',
      duration: '40 phút',
      summary: 'Làm quen let, const, các kiểu nguyên thủy và cách so sánh giá trị.',
      sections: [
        {
          heading: 'let và const',
          body: 'Dùng const mặc định, chỉ chuyển sang let khi cần gán lại. Tránh var vì phạm vi hàm dễ gây lỗi khó thấy.',
          code: "const name = 'Minh'\nlet score = 8\nscore = score + 1",
        },
        {
          heading: 'So sánh chặt',
          body: 'Luôn dùng === và !== để tránh JavaScript tự ép kiểu, ví dụ "1" == 1 trả về true nhưng "1" === 1 trả về false.',
        },
      ],
      keyPoints: ['Có 7 kiểu nguyên thủy', 'typeof giúp kiểm tra kiểu', 'null và undefined khác nhau'],
      exercise: 'Viết chương trình đổi nhiệt độ từ độ C sang độ F và in kết quả ra console.',
    },
    {
      id: 'functions-arrays',
      title: 'Bài 4–7: Hàm và mảng',
      duration: '90 phút',
      summary: 'Viết hàm tái sử dụng và xử lý mảng với map, filter, reduce.',
      sections: [
        {
          heading: 'Arrow function',
          body: 'Cú pháp ngắn gọn, phù hợp cho các hàm xử lý nhỏ truyền vào phương thức mảng.',
          code: 'const scores = [7, 9, 5, 8]\nconst passed = scores.filter((s) => s >= 6)\nconst total = scores.reduce((sum, s) => sum + s, 0)',
        },
        {
          heading: 'Hàm thuần',
          body: 'Hàm không thay đổi dữ liệu bên ngoài và luôn trả cùng kết quả với cùng đầu vào sẽ dễ kiểm thử hơn.',
        },
      ],
      keyPoints: ['map trả về mảng mới cùng độ dài', 'filter giữ phần tử thỏa điều kiện', 'reduce gộp mảng thành một giá trị'],
      exercise: 'Cho mảng điểm sinh viên, tính điểm trung bình và đếm số người đạt.',
    },
    {
      id: 'dom-events',
      title: 'Bài 8–12: DOM và sự kiện',
      duration: '2 giờ',
      summary: 'Chọn phần tử, thay đổi nội dung và phản hồi thao tác người dùng.',
      sections: [
        {
          heading: 'Chọn và cập nhật phần tử',
          body: 'querySelector trả về phần tử đầu tiên khớp với bộ chọn CSS. Dùng textContent để đặt nội dung văn bản an toàn.',
          code: "const button = document.querySelector('#counter')\nlet count = 0\nbutton.addEventListener('click', () => {\n  count++\n  button.textContent = `Đã bấm ${count} lần`\n})",
        },
        {
          heading: 'Ủy quyền sự kiện',
          body: 'Gắn một listener lên phần tử cha thay vì từng phần tử con giúp xử lý cả các phần tử được thêm sau.',
        },
      ],
      keyPoints: ['Tránh innerHTML với dữ liệu người dùng', 'event.target cho biết phần tử được tương tác', 'preventDefault ngăn hành vi mặc định của form'],
      exercise: 'Xây dựng ứng dụng to-do cho phép thêm, đánh dấu hoàn thành và xóa công việc.',
    },
  ],
  'react-first-app': [
    {
      id: 'components-props',
      title: 'Component và props',
      duration: '55 phút',
      summary: 'Chia giao diện thành các component nhỏ và truyền dữ liệu qua props.',
      sections: [
        {
          heading: 'Component là hàm',
          body: 'Một component React là hàm trả về JSX. Props là tham số đầu vào, giúp cùng một component hiển thị nhiều dữ liệu khác nhau.',
          code: 'function Greeting({ name }) {\n  return <h1>Xin chào, {name}!</h1>\n}\n\n<Greeting name="Lan" />',
        },
      ],
      keyPoints: ['Tên component bắt đầu bằng chữ hoa', 'Props là chỉ đọc', 'Dùng key khi render danh sách'],
      exercise: 'Tạo component ProductCard nhận tên, giá và ảnh, rồi hiển thị danh sách 3 sản phẩm.',
    },
    {
      id: 'state-hooks',
      title: 'State với useState',
      duration: '65 phút',
      summary: 'Lưu dữ liệu thay đổi theo tương tác và cập nhật giao diện tự động.',
      sections: [
        {
          heading: 'Khai báo state',
          body: 'useState trả về giá trị hiện tại và hàm cập nhật. Mỗi lần cập nhật, React render lại component với giá trị mới.',
          code: 'const [count, setCount] = useState(0)\n\n<button onClick={() => setCount(count + 1)}>\n  Đã bấm {count} lần\n</button>',
        },
        {
          heading: 'Nâng state lên',
          body: 'Khi nhiều component cần dùng chung một dữ liệu, đặt state ở component cha gần nhất và truyền xuống qua props.',
        },
      ],
      keyPoints: ['Không sửa state trực tiếp', 'Dùng hàm cập nhật khi giá trị mới phụ thuộc giá trị cũ', 'State là riêng của từng instance'],
      exercise: 'Xây dựng bộ lọc danh sách sinh viên theo tên với ô tìm kiếm.',
    },
    {
      id: 'project-structure',
      title: 'Tổ chức một ứng dụng nhỏ',
      duration: '50 phút',
      summary: 'Sắp xếp thư mục, tách hook và component để dự án dễ mở rộng.',
      sections: [
        {
          heading: 'Cấu trúc gợi ý',
          body: 'Nhóm file theo tính năng thay vì theo loại khi dự án lớn dần.',
          code: 'src/\n  components/\n  features/\n    todos/\n      TodoList.jsx\n      useTodos.js\n  App.jsx',
        },
      ],
      keyPoints: ['Mỗi file một component chính', 'Tách logic vào custom hook', 'Đặt tên rõ ràng, nhất quán'],
      exercise: 'Tái cấu trúc ứng dụng to-do từ bài trước thành các component và một custom hook.',
    },
  ],
  'data-structures-map': [
    {
      id: 'linear-structures',
      title: 'Cấu trúc tuyến tính',
      duration: '60 phút',
      summary: 'Mảng, danh sách liên kết, stack và queue: khi nào dùng cấu trúc nào.',
      sections: [
        {
          heading: 'Mảng và danh sách liên kết',
          body: 'Mảng truy cập theo chỉ số trong O(1) nhưng chèn giữa tốn O(n). Danh sách liên kết chèn/xóa nhanh khi đã có con trỏ, nhưng truy cập phần tử thứ k tốn O(n).',
        },
        {
          heading: 'Stack và Queue',
          body: 'Stack theo nguyên tắc LIFO, phù hợp cho undo hay kiểm tra ngoặc. Queue theo FIFO, phù hợp cho hàng đợi xử lý và BFS.',
          code: 'stack.push(x)   // thêm vào đỉnh\nstack.pop()     // lấy ra từ đỉnh\n\nqueue.push(x)   // thêm vào cuối\nqueue.shift()   // lấy ra từ đầu',
        },
      ],
      keyPoints: ['Chọn cấu trúc theo thao tác dùng nhiều nhất', 'Stack: LIFO, Queue: FIFO', 'Đệ quy ngầm sử dụng stack'],
      exercise: 'Viết hàm kiểm tra một chuỗi ngoặc ({[]}) có hợp lệ hay không bằng stack.',
    },
    {
      id: 'trees-graphs',
      title: 'Cây và đồ thị',
      duration: '75 phút',
      summary: 'Cây nhị phân tìm kiếm, duyệt cây và biểu diễn đồ thị.',
      sections: [
        {
          heading: 'Cây nhị phân tìm kiếm',
          body: 'Mọi nút bên trái nhỏ hơn nút cha, bên phải lớn hơn. Tìm kiếm trung bình O(log n) nếu cây cân bằng.',
        },
        {
          heading: 'Biểu diễn đồ thị',
          body: 'Danh sách kề tiết kiệm bộ nhớ cho đồ thị thưa, ma trận kề phù hợp cho đồ thị dày và kiểm tra cạnh nhanh.',
        },
      ],
      keyPoints: ['Duyệt inorder BST cho dãy tăng dần', 'BFS tìm đường ngắn nhất trên đồ thị không trọng số', 'DFS phù hợp kiểm tra chu trình'],
      exercise: 'Cài đặt BFS trên đồ thị biểu diễn bằng danh sách kề và in thứ tự duyệt.',
    },
  ],
  'python-data': [
    {
      id: 'read-clean',
      title: 'Đọc và làm sạch dữ liệu',
      duration: '80 phút',
      summary: 'Đọc file CSV, xử lý giá trị thiếu và chuẩn hóa kiểu dữ liệu.',
      sections: [
        {
          heading: 'Đọc dữ liệu',
          body: 'read_csv tạo DataFrame từ file CSV. Dùng head() và info() để xem nhanh cấu trúc.',
          code: "import pandas as pd\n\ndf = pd.read_csv('students.csv')\ndf.info()\ndf = df.dropna(subset=['score'])",
        },
      ],
      keyPoints: ['isna() đếm giá trị thiếu', 'astype() đổi kiểu cột', 'Luôn giữ bản sao dữ liệu gốc'],
      exercise: 'Làm sạch bộ dữ liệu điểm thi: bỏ dòng trống, chuẩn hóa tên lớp về chữ in hoa.',
    },
    {
      id: 'group-aggregate',
      title: 'Nhóm và tổng hợp',
      duration: '70 phút',
      summary: 'Dùng groupby, agg và lọc điều kiện để trả lời câu hỏi từ dữ liệu.',
      sections: [
        {
          heading: 'groupby',
          body: 'Nhóm dữ liệu theo một hoặc nhiều cột rồi áp dụng hàm tổng hợp.',
          code: "df.groupby('class')['score'].agg(['mean', 'max', 'count'])",
        },
      ],
      keyPoints: ['Lọc bằng điều kiện boolean', 'agg nhận nhiều hàm cùng lúc', 'reset_index() đưa nhóm về cột'],
      exercise: 'Tìm lớp có điểm trung bình cao nhất và số sinh viên đạt trên 8 điểm.',
    },
    {
      id: 'visualize',
      title: 'Trực quan hóa với Matplotlib',
      duration: '60 phút',
      summary: 'Vẽ biểu đồ cột, đường và histogram để trình bày kết quả phân tích.',
      sections: [
        {
          heading: 'Biểu đồ đầu tiên',
          body: 'DataFrame có sẵn phương thức plot dựa trên Matplotlib.',
          code: "import matplotlib.pyplot as plt\n\ndf['score'].plot(kind='hist', bins=10)\nplt.title('Phân bố điểm')\nplt.show()",
        },
      ],
      keyPoints: ['Luôn đặt tiêu đề và nhãn trục', 'Histogram cho phân bố, cột cho so sánh', 'Lưu hình bằng savefig()'],
      exercise: 'Vẽ biểu đồ cột so sánh điểm trung bình giữa các lớp.',
    },
  ],
}

export function getLessons(documentId: string) {
  return lessonsByDocument[documentId] ?? []
}

export function getLesson(documentId: string, lessonId: string) {
  const lessons = getLessons(documentId)
  const index = lessons.findIndex((lesson) => lesson.id === lessonId)
  if (index === -1) return undefined
  return {
    lesson: lessons[index],
    index,
    total: lessons.length,
    prev: lessons[index - 1],
    next: lessons[index + 1],
  }
}
