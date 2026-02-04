import { Question } from './types';

// Sử dụng biến môi trường (Environment Variable) để bảo mật và dễ cấu hình trên Vercel
// Nếu chạy local, nó sẽ tìm trong file .env hoặc fallback về string rỗng
export const GOOGLE_SCRIPT_URL = (import.meta as any).env?.VITE_GOOGLE_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbwCMmXh9OERlMs4g6WCtxEHF1zyppEP1iR4l0cqsn2QcDPniQSD5r1uk5eV_LLXvwA/exec";

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Đơn vị đo của cường độ điện trường trong hệ SI là gì?",
    options: {
      A: "Niutơn (N)",
      B: "Vôn trên mét (V/m)",
      C: "Cu-lông (C)",
      D: "Vôn (V)"
    },
    correctAnswer: "B",
    explanation: "Cường độ điện trường được xác định bởi công thức $E = U/d$. Trong đó $U$ tính bằng Vôn (V) và $d$ tính bằng mét (m), do đó đơn vị là V/m."
  },
  {
    id: 2,
    question: "Lực tương tác giữa hai điện tích điểm đứng yên trong chân không tỉ lệ thuận với đại lượng nào sau đây?",
    options: {
      A: "Khoảng cách giữa hai điện tích",
      B: "Bình phương khoảng cách giữa hai điện tích",
      C: "Tích độ lớn của hai điện tích",
      D: "Tổng độ lớn của hai điện tích"
    },
    correctAnswer: "C",
    explanation: "Theo định luật Cu-lông: $F = k \\frac{|q_1q_2|}{r^2}$, lực $F$ tỉ lệ thuận với tích độ lớn hai điện tích $|q_1q_2|$."
  },
  {
    id: 3,
    question: "Vectơ cường độ điện trường $\\vec{E}$ tại một điểm do một điện tích điểm âm gây ra có hướng như thế nào?",
    options: {
      A: "Hướng về phía điện tích âm đó",
      B: "Hướng ra xa điện tích âm đó",
      C: "Tiếp tuyến với đường tròn tâm là điện tích",
      D: "Luôn hướng theo chiều từ trái sang phải"
    },
    correctAnswer: "A",
    explanation: "Theo quy ước, các đường sức điện luôn đi vào điện tích âm, do đó vectơ cường độ điện trường tại một điểm bất kỳ sẽ hướng về phía điện tích âm gây ra nó."
  },
  {
    id: 4,
    question: "Trong điện trường đều, công thức liên hệ giữa cường độ điện trường $E$, hiệu điện thế $U$ và khoảng cách $d$ giữa hai hình chiếu của hai điểm lên đường sức là:",
    options: {
      A: "$U = E \\cdot d$",
      B: "$E = U \\cdot d$",
      C: "$d = E \\cdot U$",
      D: "$U = \\frac{E}{d}$"
    },
    correctAnswer: "A",
    explanation: "Trong điện trường đều, mối liên hệ giữa cường độ điện trường và hiệu điện thế được xác định qua công thức $E = U/d$, hay viết lại là $U = E \\cdot d$."
  },
  {
    id: 5,
    question: "Nếu đặt hai điện tích điểm vào trong một môi trường điện môi đồng tính có hằng số điện môi $\\epsilon = 2$ (giữ nguyên khoảng cách) thì lực tương tác giữa chúng thay đổi như thế nào so với khi đặt trong chân không?",
    options: {
      A: "Tăng lên 2 lần",
      B: "Giảm đi 2 lần",
      C: "Giảm đi 4 lần",
      D: "Không thay đổi"
    },
    correctAnswer: "B",
    explanation: "Công thức lực Cu-lông trong môi trường điện môi là $F = \\frac{k|q_1q_2|}{\\epsilon r^2}$. Vì lực $F$ tỉ lệ nghịch với hằng số điện môi $\\epsilon$, nên khi $\\epsilon = 2$, lực sẽ giảm đi 2 lần."
  },
  {
    id: 6,
    question: "Một điện tích dương $q$ được đặt trong điện trường đều có cường độ điện trường $\\vec{E}$. Lực điện $\\vec{F}$ tác dụng lên điện tích đó sẽ:",
    options: {
      A: "Ngược chiều với $\\vec{E}$",
      B: "Cùng chiều với $\\vec{E}$",
      C: "Vuông góc với $\\vec{E}$",
      D: "Có chiều tùy ý"
    },
    correctAnswer: "B",
    explanation: "Ta có công thức vectơ $\\vec{F} = q\\vec{E}$. Vì $q > 0$ nên vectơ lực $\\vec{F}$ và vectơ cường độ điện trường $\\vec{E}$ luôn cùng phương, cùng chiều."
  },
  {
    id: 7,
    question: "Đặc điểm nào dưới đây KHÔNG phải là đặc điểm của điện trường đều?",
    options: {
      A: "Vectơ cường độ điện trường tại mọi điểm là như nhau",
      B: "Các đường sức điện là các đường thẳng song song cách đều nhau",
      C: "Cường độ điện trường có độ lớn thay đổi theo vị trí",
      D: "Lực điện tác dụng lên một điện tích thử là không đổi tại mọi điểm"
    },
    correctAnswer: "C",
    explanation: "Điện trường đều có cường độ điện trường tại mọi điểm bằng nhau về cả độ lớn và hướng. Phát biểu nói độ lớn thay đổi là sai."
  },
  {
    id: 8,
    question: "Đại lượng nào sau đây đặc trưng cho khả năng tác dụng lực của điện trường tại một điểm?",
    options: {
      A: "Điện thế",
      B: "Cường độ điện trường",
      C: "Công của lực điện",
      D: "Đường sức điện"
    },
    correctAnswer: "B",
    explanation: "Cường độ điện trường là đại lượng vectơ đặc trưng cho điện trường về phương diện tác dụng lực tại một điểm cụ thể."
  },
  {
    id: 9,
    question: "Hai điện tích điểm sẽ đẩy nhau khi nào?",
    options: {
      A: "Chúng cùng là điện tích dương hoặc cùng là điện tích âm",
      B: "Một điện tích dương và một điện tích âm",
      C: "Cả hai đều không mang điện",
      D: "Khi khoảng cách giữa chúng rất lớn"
    },
    correctAnswer: "A",
    explanation: "Theo quy tắc tương tác tĩnh điện, các điện tích cùng dấu thì đẩy nhau, các điện tích trái dấu thì hút nhau."
  },
  {
    id: 10,
    question: "According to Coulomb's law, the magnitude of the electrostatic force between two point charges is inversely proportional to which of the following?",
    options: {
      A: "The sum of the charges",
      B: "The distance between the charges",
      C: "The square of the distance between the charges",
      D: "The product of the charges"
    },
    correctAnswer: "C",
    explanation: "Coulomb's law formula is $F = k \\frac{|q_1q_2|}{r^2}$. This shows that the force $F$ is inversely proportional to the square of the distance ($r^2$) between the charges."
  }
];