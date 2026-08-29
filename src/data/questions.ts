import { Question } from '../types';

export const RAW_QUESTIONS: Question[] = [
  // ==========================================
  // CHẶNG 1: NHẬN BIẾT (5 CÂU)
  // ==========================================
  {
    id: 1,
    level: 'NHAN_BIET',
    levelTitle: 'Chặng 1: NHẬN BIẾT',
    topic: 'Thể loại & Đặc trưng',
    question: 'Văn bản "Bài học đường đời đầu tiên" thuộc thể loại văn học nào?',
    options: [
      'Truyện ngắn hiện đại viết về đề tài nông thôn',
      'Truyện đồng thoại viết cho thiếu nhi',
      'Truyện cổ tích dân gian tái bản cho học sinh',
      'Truyện ngụ ngôn châm biếm đả kích xã hội',
    ],
    answer: 1, // B
    explanation:
      'Văn bản thuộc thể loại truyện đồng thoại viết cho thiếu nhi. Tác phẩm khắc họa các nhân vật là loài vật được nhân hóa (Dế Mèn, Dế Choắt, chị Cốc), vừa mang đặc tính sinh học tự nhiên vừa mang tâm lý xã hội của con người.',
  },
  {
    id: 2,
    level: 'NHAN_BIET',
    levelTitle: 'Chặng 1: NHẬN BIẾT',
    topic: 'Tác giả & Xuất xứ',
    question: 'Tác giả Tô Hoài sáng tác "Dế Mèn phiêu lưu ký" vào năm nào và đoạn trích "Bài học đường đời đầu tiên" nằm ở vị trí nào?',
    options: [
      'Năm 1941, nằm ở Chương 1 của tác phẩm',
      'Năm 1945, nằm ở Chương 5 của tác phẩm',
      'Năm 1954, nằm ở Chương cuối của tác phẩm',
      'Năm 1930, nằm ở phần Lời tựa của tác phẩm',
    ],
    answer: 0, // A
    explanation:
      '"Dế Mèn phiêu lưu ký" (gồm 10 chương) được Tô Hoài sáng tác năm 1941. Đoạn trích "Bài học đường đời đầu tiên" nằm ở ngay Chương 1, kể về vẻ đẹp cường tráng, tính kiêu ngạo của Dế Mèn và cái chết thương tâm của Dế Choắt.',
  },
  {
    id: 3,
    level: 'NHAN_BIET',
    levelTitle: 'Chặng 1: NHẬN BIẾT',
    topic: 'Ngôi kể & Tác dụng',
    question: 'Đoạn trích được kể theo ngôi thứ mấy và mang lại tác dụng nghệ thuật lớn nhất là gì?',
    options: [
      'Ngôi thứ ba, giúp câu chuyện mang tính khách quan và bao quát toàn cảnh',
      'Ngôi thứ hai, giúp người đọc như đang trực tiếp đối thoại với nhà văn',
      'Ngôi thứ nhất (nhân vật "tôi" - Dế Mèn), giúp câu chuyện chân thực và bộc lộ sâu sắc tâm lý hối hận',
      'Ngôi thứ ba giấu mình, giúp nhân vật bộc lộ hành động tự do mà không cần suy nghĩ',
    ],
    answer: 2, // C
    explanation:
      'Tác giả sử dụng ngôi kể thứ nhất xưng "tôi" (chính Dế Mèn tự kể). Ngôi kể này giúp câu chuyện chân thực, tự nhiên và bộc lộ trực tiếp những chuyển biến tâm lý sâu sắc từ kiêu ngạo đến hối lỗi tột cùng.',
  },
  {
    id: 4,
    level: 'NHAN_BIET',
    levelTitle: 'Chặng 1: NHẬN BIẾT',
    topic: 'Ngoại hình Dế Mèn',
    question: 'Chi tiết nào trong văn bản miêu tả hàm răng khỏe khoắn, tràn đầy sức sống của chàng Dế Mèn?',
    options: [
      'Hai cái răng lúc nào cũng khua răng rắc oai vệ như lưỡi gươm sáng',
      'Hai cái răng đen nhánh lúc nào cũng nhai ngoàm ngoạp như hai lưỡi liềm máy làm việc',
      'Hàm răng sắc nhọn có thể gặm đứt cả những nhánh cây gai rậm rạp',
      'Bộ răng trắng tinh, lúc nào cũng nghiến sột soạt để dọa nạt các loài vật khác',
    ],
    answer: 1, // B
    explanation:
      'Văn bản miêu tả: "Hai cái răng đen nhánh lúc nào cũng nhai ngoàm ngoạp như hai lưỡi liềm máy làm việc", sử dụng hình ảnh so sánh độc đáo làm nổi bật vẻ đẹp khỏe khoắn, tràn đầy sinh lực của loài dế.',
  },
  {
    id: 5,
    level: 'NHAN_BIET',
    levelTitle: 'Chặng 1: NHẬN BIẾT',
    topic: 'Ngoại hình Dế Choắt',
    question: 'Đặc điểm ngoại hình nào của Dế Choắt được Tô Hoài miêu tả để làm nổi bật vẻ ốm yếu, đáng thương?',
    options: [
      'Người béo múp míp, đôi cánh dài chấm gót nhưng lười vận động',
      'Người gầy gò lêu nghêu như gã nghiện thuốc phiện, cánh ngắn củn hở cả mạng sườn như cởi trần mặc áo gi-lê',
      'Đôi càng sắc nhọn, râu dài uốn cong nhưng tính tình nhút nhát',
      'Khuôn mặt dữ tợn, răng vàng ố và đôi chân khập khiễng',
    ],
    answer: 1, // B
    explanation:
      'Dế Choắt được khắc họa: "Người gầy gò và dài lêu nghêu như một gã nghiện thuốc phiện", "cánh ngắn củn đến giữa lưng, hở cả mạng sườn như người cởi trần mặc áo gi-lê", thể hiện sự ốm yếu, tội nghiệp.',
  },

  // ==========================================
  // CHẶNG 2: THÔNG HIỂU (5 CÂU)
  // ==========================================
  {
    id: 6,
    level: 'THONG_HIEU',
    levelTitle: 'Chặng 2: THÔNG HIỂU',
    topic: 'Tính cách Dế Mèn',
    question: 'Nhận xét nào sau đây phản ánh chính xác nhất bản chất tính cách của Dế Mèn ở phần đầu đoạn trích?',
    options: [
      'Mạnh mẽ, giàu lòng nghĩa hiệp và luôn sẵn sàng bênh vực kẻ yếu thế',
      'Nhút nhát, lười biếng, thích sống cô độc và trốn tránh xã hội',
      'Khỏe khoắn, tự lập sớm nhưng kiêu ngạo, hợm hĩnh, ảo tưởng sức mạnh bắp thịt',
      'Độc ác, xảo quyệt, cố tình mưu hại đồng loại để trở thành bá chủ muôn loài',
    ],
    answer: 2, // C
    explanation:
      'Dế Mèn có thân hình cường tráng, tự lập sớm nhưng lại mắc thói kiêu ngạo, tự phụ: quát cào cào, ghẹo gọng vó, coi thường Dế Choắt và ảo tưởng mình "sắp đứng đầu thiên hạ rồi".',
  },
  {
    id: 7,
    level: 'THONG_HIEU',
    levelTitle: 'Chặng 2: THÔNG HIỂU',
    topic: 'Thái độ ứng xử',
    question: 'Vì sao Dế Mèn kiên quyết từ chối lời khẩn cầu đào ngách thông sang hang của Dế Choắt?',
    options: [
      'Vì Dế Mèn quá bận rộn với các chuyến phiêu lưu không có thời gian giúp bạn',
      'Vì sợ việc đào ngách sẽ làm sập đất ảnh hưởng đến khu vườn chung',
      'Do thói ích kỷ, trịch thượng, khinh thường kẻ yếu và sợ bị phiền hà liên lụy',
      'Vì Dế Choắt không chịu trả tiền công đào đất xứng đáng cho Dế Mèn',
    ],
    answer: 2, // C
    explanation:
      'Dế Mèn từ chối bằng giọng điệu khinh khỉnh: "Hức! Thông ngách sang nhà ta? Dễ nghe nhỉ!... Đào tổ nông thì cho chết!". Điều này thể hiện sự ích kỷ, vô cảm trước hoàn cảnh ốm đau của bạn láng giềng.',
  },
  {
    id: 8,
    level: 'THONG_HIEU',
    levelTitle: 'Chặng 2: THÔNG HIỂU',
    topic: 'Diễn biến tâm lý',
    question: 'Thái độ và hành động của Dế Mèn thay đổi như thế nào từ lúc trêu chị Cốc đến khi chị Cốc mổ Dế Choắt?',
    options: [
      'Từ sợ sệt nhút nhát chuyển sang vô cùng dũng cảm xông ra đánh nhau với chị Cốc',
      'Từ ngạo nghễ, nghịch ranh thách thức sang hoảng sợ tột độ, hèn nhát nằm im thin thít trốn trong hang',
      'Từ bình tĩnh quan sát sang tức giận quát mắng chị Cốc vì đã trừng phạt nhầm người',
      'Luôn giữ thái độ ung dung tự đắc vì tin chắc hang của mình rất kiên cố',
    ],
    answer: 1, // B
    explanation:
      'Trước khi trêu Cốc, Mèn huênh hoang, hát trêu tức rồi chuồn vào hang. Nhưng khi nghe tiếng Cốc mổ bồm bộp sát vách, Mèn hoảng sợ "khiếp, nằm im thin thít", lộ rõ sự hèn nhát của kẻ gây họa rồi bỏ mặc bạn bè.',
  },
  {
    id: 9,
    level: 'THONG_HIEU',
    levelTitle: 'Chặng 2: THÔNG HIỂU',
    topic: 'Nghệ thuật đồng thoại',
    question: 'Đặc sắc nghệ thuật nổi bật nhất tạo nên sức hấp dẫn của văn bản "Bài học đường đời đầu tiên" là gì?',
    options: [
      'Nghệ thuật xây dựng cốt truyện ly kỳ, rùng rợn và nhiều yếu tố ma mị',
      'Nghệ thuật nhân hóa đặc sắc kết hợp hệ thống từ láy tượng hình, tượng thanh và miêu tả tâm lý tinh tế',
      'Sử dụng nhiều điển tích cổ điển và các câu thành ngữ Hán - Việt uyên bác',
      'Biện pháp cường điệu hóa tuyệt đối để biến loài vật thành những vị siêu anh hùng',
    ],
    answer: 1, // B
    explanation:
      'Nghệ thuật nhân hóa tài tình (gán cho loài vật tính cách, tâm lý xã hội con người), kết hợp hệ thống từ láy tượng hình (mẫm bóng, lêu nghêu, dún dẩy...), tượng thanh (phanh phách, ngoàm ngoạp, bồm bộp...) và miêu tả tâm lý chân thực.',
  },
  {
    id: 10,
    level: 'THONG_HIEU',
    levelTitle: 'Chặng 2: THÔNG HIỂU',
    topic: 'Lời khuyên sâu sắc',
    question: 'Trước khi trút hơi thở cuối cùng, Dế Choắt đã để lại lời khuyên xương máu nào cho Dế Mèn?',
    options: [
      '"Ở đời phải biết ăn uống điều độ, luyện tập thân thể để không bị kẻ khác bắt nạt."',
      '"Ở đời mà có thói hung hăng bậy bạ, có óc mà không biết nghĩ, sớm muộn rồi cũng mang vạ vào mình đấy."',
      '"Hãy mau chóng chuyển đến vùng đất mới màu mỡ hơn để tránh xa mụ Cốc dữ tợn."',
      '"Phải luôn tích lũy thật nhiều của cải lương thực để phòng khi gặp hoạn nạn khó khăn."',
    ],
    answer: 1, // B
    explanation:
      'Lời trăng trối của Choắt: "Ở đời mà có thói hung hăng bậy bạ, có óc mà không biết nghĩ, sớm muộn rồi cũng mang vạ vào mình đấy" là bài học đạo đức cao cả, đầy vị tha giúp thức tỉnh lương tri của Dế Mèn.',
  },

  // ==========================================
  // CHẶNG 3: VẬN DỤNG (5 CÂU)
  // ==========================================
  {
    id: 11,
    level: 'VAN_DUNG',
    levelTitle: 'Chặng 3: VẬN DỤNG',
    topic: 'Bài học khiêm tốn',
    question: 'Từ sai lầm "tự mãn, cậy sức mạnh bắp thịt" của Dế Mèn, em rút ra bài học ứng xử nào khi bản thân đạt thành tích học tập cao hoặc có năng khiếu vượt trội trong lớp?',
    options: [
      'Tự hào khoe khoang khắp nơi để mọi người trong lớp phải nể phục và sợ hãi mình',
      'Luôn khiêm tốn, hòa đồng, sẵn sàng chia sẻ kinh nghiệm và giúp đỡ các bạn cùng tiến bộ',
      'Chỉ kết bạn với những người giỏi bằng hoặc hơn mình, tránh tiếp xúc với các bạn yếu hơn',
      'Tự cho mình quyền phê bình, chê bai những khuyết điểm của các bạn khác trong lớp',
    ],
    answer: 1, // B
    explanation:
      'Người có năng lực thật sự luôn biết khiêm tốn và hòa đồng. Dùng sự hiểu biết, điểm mạnh của mình để tương trợ bạn bè cùng tiến bộ chính là biểu hiện của một nhân cách đẹp, tránh vết xe đổ kiêu ngạo của Dế Mèn.',
  },
  {
    id: 12,
    level: 'VAN_DUNG',
    levelTitle: 'Chặng 3: VẬN DỤNG',
    topic: 'Lòng nhân ái & Giúp đỡ',
    question: 'Nếu bắt gặp một bạn học trong trường có thể lực yếu ớt hoặc hoàn cảnh khó khăn đang bị bạn bè trêu chọc, hành động nào thể hiện đúng tinh thần nhân văn cao đẹp?',
    options: [
      'Đứng ngoài quan sát, quay video đăng lên mạng xã hội để mọi người cùng xem',
      'Cùng hùa theo các bạn trêu chọc vì nghĩ rằng chỉ đùa vui không gây hại gì',
      'Đồng cảm, lên tiếng can ngăn bạn bè, động viên và cùng các bạn khác hỗ trợ bạn vượt qua khó khăn',
      'Lờ đi coi như không biết để tránh bị lôi kéo vào rắc rối phiền toái',
    ],
    answer: 2, // C
    explanation:
      'Trái ngược với sự vô cảm, khinh miệt kẻ yếu của Dế Mèn đối với Dế Choắt, tinh thần nhân ái yêu cầu chúng ta phải biết bảo vệ, cảm thông và sẻ chia với những người yếu thế, gặp hoàn cảnh thiệt thòi.',
  },
  {
    id: 13,
    level: 'VAN_DUNG',
    levelTitle: 'Chặng 3: VẬN DỤNG',
    topic: 'Trách nhiệm với hành vi',
    question: 'Nhiều bạn học sinh thường có thói quen trêu chọc quá đà rồi bao biện "chỉ trêu một tí cho vui". Qua cái chết của Dế Choắt, em hiểu gì về hậu quả của những trò đùa vô ý thức?',
    options: [
      'Trò đùa vô ý thức hoàn toàn vô hại nếu người bị trêu không phản ứng mạnh',
      'Mọi hành động thiếu suy nghĩ thấu đáo đều có thể gây ra tổn thương lớn, thậm chí để lại hậu quả không thể cứu vãn',
      'Chỉ cần sau khi đùa biết xin lỗi là mọi hậu quả đều được xóa bỏ hoàn toàn',
      'Nên chọn những người nhút nhát để trêu đùa vì họ sẽ không bao giờ mách thầy cô',
    ],
    answer: 1, // B
    explanation:
      'Hành động trêu chị Cốc của Dế Mèn ban đầu chỉ xuất phát từ trò nghịch ngợm ngông cuồng, nhưng hậu quả lại cướp đi mạng sống của Dế Choắt. Bài học nhắc nhở mỗi học sinh phải luôn có trách nhiệm với lời nói và hành vi của mình.',
  },
  {
    id: 14,
    level: 'VAN_DUNG',
    levelTitle: 'Chặng 3: VẬN DỤNG',
    topic: 'Dũng cảm nhận lỗi & Sửa sai',
    question: 'Hình ảnh Dế Mèn khóc lóc đau đớn, tự chôn cất Dế Choắt và suy ngẫm bên nấm mộ dạy cho chúng ta bài học gì về sự trưởng thành?',
    options: [
      'Khi mắc sai lầm thì nên trốn tránh để thời gian làm mọi người quên đi',
      'Biết dũng cảm nhìn nhận khuyết điểm, ân hận chân thành và quyết tâm sửa sai là bước đầu tiên để trưởng thành',
      'Chỉ cần cảm thấy buồn bã trong lòng là đã đủ chuộc lại mọi lỗi lầm trong quá khứ',
      'Trưởng thành nghĩa là không bao giờ được phép giao tiếp với ai để tránh phạm sai lầm',
    ],
    answer: 1, // B
    explanation:
      'Nhân cách con người thực sự trưởng thành khi biết tự vấn lương tâm, dám đối diện thẳng thắn với lỗi lầm, có sự ăn năn chân thực và thay đổi hành động để sống hướng thiện, có trách nhiệm hơn.',
  },
  {
    id: 15,
    level: 'VAN_DUNG',
    levelTitle: 'Chặng 3: VẬN DỤNG',
    topic: 'Lắng nghe & Tôn trọng',
    question: 'Khi nhận được lời khuyên can hoặc góp ý chân thành từ bạn bè, thầy cô về một việc làm chưa đúng của mình, thái độ chuẩn mực nhất là gì?',
    options: [
      'Tỏ thái độ bực bội, quát mắng người góp ý vì nghĩ họ cố tình bới móc mình',
      'Bằng mặt nhưng không bằng lòng, ngoài mặt đồng ý nhưng sau lưng vẫn làm theo ý mình',
      'Bình tĩnh lắng nghe với thái độ cầu thị, nghiêm túc suy ngẫm để điều chỉnh bản thân đúng đắn hơn',
      'Ngay lập tức cắt đứt quan hệ bạn bè với người dám đưa ra lời can ngăn',
    ],
    answer: 2, // C
    explanation:
      'Khi Dế Choắt can ngăn Mèn trêu Cốc, Mèn đã quát mắng trịch thượng và bỏ ngoài tai, dẫn đến hậu quả thảm khốc. Vì vậy, thái độ biết lắng nghe, tôn trọng lời khuyên chân thành là yếu tố cốt lõi để giữ an toàn và hoàn thiện bản thân.',
  },
];

/**
 * Creates a fresh randomized instance of questions while keeping the 3 stages distinct
 * and shuffling options A, B, C, D without corrupting the correct answer tracking.
 */
export function getPreparedQuiz(): Question[] {
  // Group questions by level
  const nhanBiet = RAW_QUESTIONS.filter((q) => q.level === 'NHAN_BIET');
  const thongHieu = RAW_QUESTIONS.filter((q) => q.level === 'THONG_HIEU');
  const vanDung = RAW_QUESTIONS.filter((q) => q.level === 'VAN_DUNG');

  // Shuffle within each level to give variety
  const shuffleArray = <T>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const orderedList = [
    ...shuffleArray(nhanBiet),
    ...shuffleArray(thongHieu),
    ...shuffleArray(vanDung),
  ];

  // For each question, shuffle its options and track the new correct answer index
  return orderedList.map((q) => {
    const originalOptions = q.options;
    const correctText = originalOptions[q.answer];

    // Create indexed options to shuffle
    const indexedOptions = originalOptions.map((opt, idx) => ({
      text: opt,
      isCorrect: idx === q.answer,
    }));

    const shuffledIndexed = shuffleArray(indexedOptions);
    const newAnswerIndex = shuffledIndexed.findIndex((item) => item.isCorrect);

    return {
      ...q,
      options: shuffledIndexed.map((item) => item.text),
      answer: newAnswerIndex,
    };
  });
}
