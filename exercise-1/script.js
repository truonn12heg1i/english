// DANH SÁCH TỪ VỰNG
const vocabulary = [
    // UNIT 1
    { unit: 1, word: "benefit", type: "n", meaning: "lợi ích" },
    { unit: 1, word: "bond", type: "n", meaning: "sự gắn bó" },
    { unit: 1, word: "breadwinner", type: "n", meaning: "người trụ cột gia đình" },
    { unit: 1, word: "character", type: "n", meaning: "tính cách" },
    { unit: 1, word: "cheer up", type: "v", meaning: "làm vui lên" },
    { unit: 1, word: "damage", type: "v", meaning: "phá hỏng" },
    { unit: 1, word: "gratitude", type: "n", meaning: "lòng biết ơn" },
    { unit: 1, word: "grocery", type: "n", meaning: "thực phẩm, hàng tạp hóa" },
    { unit: 1, word: "homemaker", type: "n", meaning: "người nội trợ" },
    { unit: 1, word: "laundry", type: "n", meaning: "quần áo cần giặt" },
    { unit: 1, word: "manner", type: "n", meaning: "cách ứng xử" },
    { unit: 1, word: "responsibility", type: "n", meaning: "trách nhiệm" },
    { unit: 1, word: "routine", type: "n", meaning: "thói quen thường ngày" },
    { unit: 1, word: "rubbish", type: "n", meaning: "rác" },
    { unit: 1, word: "spotlessly", type: "adv", meaning: "sạch không tì vết" },
    { unit: 1, word: "strengthen", type: "v", meaning: "củng cố" },
    { unit: 1, word: "support", type: "n/v", meaning: "sự hỗ trợ; hỗ trợ" },
    { unit: 1, word: "truthful", type: "adj", meaning: "trung thực" },
    { unit: 1, word: "value", type: "n/v", meaning: "giá trị; coi trọng" },
    { unit: 1, word: "washing-up", type: "n", meaning: "việc rửa bát" },
    { unit: 1, word: "housework", type: "n", meaning: "việc nhà" },
    { unit: 1, word: "encourage", type: "v", meaning: "khuyến khích" },
    { unit: 1, word: "respect", type: "n/v", meaning: "sự tôn trọng; tôn trọng" },
    { unit: 1, word: "achievement", type: "n", meaning: "thành tựu" },

    // UNIT 2
    { unit: 2, word: "adopt", type: "v", meaning: "áp dụng" },
    { unit: 2, word: "appliance", type: "n", meaning: "thiết bị" },
    { unit: 2, word: "awareness", type: "n", meaning: "nhận thức" },
    { unit: 2, word: "calculate", type: "v", meaning: "tính toán" },
    { unit: 2, word: "carbon footprint", type: "n", meaning: "dấu chân carbon" },
    { unit: 2, word: "chemical", type: "n", meaning: "hóa chất" },
    { unit: 2, word: "eco-friendly", type: "adj", meaning: "thân thiện với môi trường" },
    { unit: 2, word: "electrical", type: "adj", meaning: "thuộc về điện" },
    { unit: 2, word: "emission", type: "n", meaning: "sự phát thải" },
    { unit: 2, word: "energy", type: "n", meaning: "năng lượng" },
    { unit: 2, word: "estimate", type: "v", meaning: "ước tính" },
    { unit: 2, word: "global", type: "adj", meaning: "toàn cầu" },
    { unit: 2, word: "issue", type: "n", meaning: "vấn đề" },
    { unit: 2, word: "lifestyle", type: "n", meaning: "lối sống" },
    { unit: 2, word: "litter", type: "n/v", meaning: "rác; vứt rác bừa bãi" },
    { unit: 2, word: "material", type: "n", meaning: "vật liệu" },
    { unit: 2, word: "organic", type: "adj", meaning: "hữu cơ" },
    { unit: 2, word: "public transport", type: "n", meaning: "giao thông công cộng" },
    { unit: 2, word: "refillable", type: "adj", meaning: "có thể đổ đầy lại" },
    { unit: 2, word: "resource", type: "n", meaning: "tài nguyên" },
    { unit: 2, word: "sustainable", type: "adj", meaning: "bền vững" },
    { unit: 2, word: "reusable", type: "adj", meaning: "có thể tái sử dụng" },
    { unit: 2, word: "reduce", type: "v", meaning: "giảm" },
    { unit: 2, word: "pollution", type: "n", meaning: "sự ô nhiễm" },

    // UNIT 3
    { unit: 3, word: "audience", type: "n", meaning: "khán giả" },
    { unit: 3, word: "contest", type: "n", meaning: "cuộc thi" },
    { unit: 3, word: "concert", type: "n", meaning: "buổi hòa nhạc" },
    { unit: 3, word: "judge", type: "n/v", meaning: "giám khảo; đánh giá" },
    { unit: 3, word: "musician", type: "n", meaning: "nhạc sĩ" },
    { unit: 3, word: "musical", type: "adj", meaning: "thuộc về âm nhạc" },
    { unit: 3, word: "performance", type: "n", meaning: "màn trình diễn" },
    { unit: 3, word: "perform", type: "v", meaning: "biểu diễn" },
    { unit: 3, word: "performer", type: "n", meaning: "người biểu diễn" },
    { unit: 3, word: "participant", type: "n", meaning: "người tham gia" },
    { unit: 3, word: "talent", type: "n", meaning: "tài năng" },
    { unit: 3, word: "talented", type: "adj", meaning: "có tài năng" },
    { unit: 3, word: "famous", type: "adj", meaning: "nổi tiếng" },
    { unit: 3, word: "popular", type: "adj", meaning: "phổ biến, được yêu thích" },
    { unit: 3, word: "release", type: "v/n", meaning: "phát hành; sự phát hành" },
    { unit: 3, word: "single", type: "n", meaning: "đĩa đơn" },
    { unit: 3, word: "album", type: "n", meaning: "album" },
    { unit: 3, word: "instrument", type: "n", meaning: "nhạc cụ" },
    { unit: 3, word: "atmosphere", type: "n", meaning: "bầu không khí" },
    { unit: 3, word: "stage", type: "n", meaning: "sân khấu" },
    { unit: 3, word: "series", type: "n", meaning: "loạt chương trình" },
    { unit: 3, word: "combine", type: "v", meaning: "kết hợp" },
    { unit: 3, word: "identify", type: "v", meaning: "nhận diện, xác định" },
    { unit: 3, word: "semi-final", type: "n", meaning: "vòng bán kết" },
    { unit: 3, word: "final", type: "n/adj", meaning: "vòng chung kết; cuối cùng" },
    { unit: 3, word: "guest", type: "n", meaning: "khách mời" },
    { unit: 3, word: "competition", type: "n", meaning: "cuộc thi, sự cạnh tranh" },
    { unit: 3, word: "style", type: "n", meaning: "phong cách" },

    // UNIT 4
    { unit: 4, word: "access", type: "n/v", meaning: "sự tiếp cận; tiếp cận" },
    { unit: 4, word: "announcement", type: "n", meaning: "thông báo" },
    { unit: 4, word: "boost", type: "v", meaning: "thúc đẩy, tăng cường" },
    { unit: 4, word: "cheerful", type: "adj", meaning: "vui vẻ" },
    { unit: 4, word: "community", type: "n", meaning: "cộng đồng" },
    { unit: 4, word: "community service", type: "n", meaning: "hoạt động phục vụ cộng đồng" },
    { unit: 4, word: "confidence", type: "n", meaning: "sự tự tin" },
    { unit: 4, word: "confused", type: "adj", meaning: "bối rối" },
    { unit: 4, word: "deliver", type: "v", meaning: "giao hàng, phân phát" },
    { unit: 4, word: "donate", type: "v", meaning: "quyên góp" },
    { unit: 4, word: "donation", type: "n", meaning: "sự quyên góp" },
    { unit: 4, word: "generous", type: "adj", meaning: "hào phóng" },
    { unit: 4, word: "involved", type: "adj", meaning: "tham gia, có liên quan" },
    { unit: 4, word: "life-saving", type: "adj", meaning: "cứu mạng" },
    { unit: 4, word: "non-governmental", type: "adj", meaning: "phi chính phủ" },
    { unit: 4, word: "orphanage", type: "n", meaning: "trại trẻ mồ côi" },
    { unit: 4, word: "participate", type: "v", meaning: "tham gia" },
    { unit: 4, word: "practical", type: "adj", meaning: "thiết thực, thực tế" },
    { unit: 4, word: "raise", type: "v", meaning: "gây quỹ, nâng lên" },
    { unit: 4, word: "remote", type: "adj", meaning: "xa xôi, hẻo lánh" },
    { unit: 4, word: "various", type: "adj", meaning: "đa dạng, khác nhau" },
    { unit: 4, word: "volunteer", type: "n/v", meaning: "tình nguyện viên; tình nguyện" },
    { unit: 4, word: "voluntary", type: "adj", meaning: "tự nguyện" },
    { unit: 4, word: "volunteering", type: "n", meaning: "hoạt động tình nguyện" },
    { unit: 4, word: "disadvantaged", type: "adj", meaning: "có hoàn cảnh khó khăn" },
    { unit: 4, word: "development", type: "n", meaning: "sự phát triển" },
    { unit: 4, word: "improve", type: "v", meaning: "cải thiện" },
    { unit: 4, word: "opportunity", type: "n", meaning: "cơ hội" },
    { unit: 4, word: "provide", type: "v", meaning: "cung cấp" },
    { unit: 4, word: "support", type: "n/v", meaning: "sự hỗ trợ; hỗ trợ" }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function showQuestion() {
    let question = vocabulary[currentQuestion];

    document.getElementById("question-number").innerText =
        `Câu ${currentQuestion + 1} / ${vocabulary.length}`;

    document.getElementById("unit").innerText = `UNIT ${question.unit}`;
    document.getElementById("meaning").innerText = question.meaning;

    document.getElementById("word").value = "";
    document.getElementById("type").value = "";

    document.getElementById("word").disabled = false;
    document.getElementById("type").disabled = false;

    document.getElementById("result").innerText = "";
    document.getElementById("check-btn").hidden = false;
    document.getElementById("next-btn").hidden = true;

    document.getElementById("progress-bar").style.width =
        ((currentQuestion + 1) / vocabulary.length * 100) + "%";

    answered = false;
}

function checkAnswer() {
    if (answered) {
        return;
    }

    let word = document.getElementById("word").value.trim().toLowerCase();
    let type = document.getElementById("type").value.trim().toLowerCase();
    let question = vocabulary[currentQuestion];

    if (word === "" || type === "") {
        document.getElementById("result").innerText =
            "Vui lòng điền đầy đủ đáp án!";
        document.getElementById("result").className = "wrong";
        return;
    }

    let correctWord = word === question.word.toLowerCase();
    let correctType = type === question.type.toLowerCase();
    let result = document.getElementById("result");

    if (correctWord && correctType) {
        result.innerText = "✓ Chính xác! Bạn làm rất tốt.";
        result.className = "correct";
        score++;
    } else {
        result.innerText =
            `✗ Chưa chính xác! Đáp án: ${question.word} (${question.type})`;
        result.className = "wrong";
    }

    document.getElementById("score").innerText = `Điểm: ${score}`;
    document.getElementById("correct-count").innerText = `Tiền: ${score * 500} đồng`;

    document.getElementById("word").disabled = true;
    document.getElementById("type").disabled = true;

    document.getElementById("check-btn").hidden = true;
    document.getElementById("next-btn").hidden = false;

    answered = true;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < vocabulary.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.querySelector(".question-box").innerHTML = `
        <h2 style="text-align: center;">HOÀN THÀNH!</h2>

        <h1 style="margin: 25px 0; color: #16a34a;">
            ${score} / ${vocabulary.length}
        </h1>

        <p style="text-align: center;">
            Bạn đã hoàn thành bài kiểm tra từ vựng Unit 1 - 4.
        </p>

        <button onclick="restartTest()">
            Làm lại bài kiểm tra
        </button>
    `;

    document.getElementById("question-number").innerText = "Đã hoàn thành";
    document.getElementById("progress-bar").style.width = "100%";
}

function restartTest() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("score").innerText = "Điểm: 0";
    document.getElementById("correct-count").innerText = "Đúng: 0";

    location.reload();
}

showQuestion();
