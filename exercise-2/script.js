const exercises = [
  // 1-10: print cơ bản
  {p:"PHẦN 1 · PRINT",d:"Dễ",q:'Dùng print() để in dòng chữ: Xin chào Python',e:"Xin chào Python"},
  {p:"PHẦN 1 · PRINT",d:"Dễ",q:'In tên ngôn ngữ Python ra màn hình.',e:"Python"},
  {p:"PHẦN 1 · PRINT",d:"Dễ",q:'In số 2026 ra màn hình (không đặt số trong dấu nháy).',e:"2026"},
  {p:"PHẦN 1 · PRINT",d:"Dễ",q:'In hai dòng: Hoc lap trinh và That thu vi. Dùng một hoặc nhiều lệnh print().',e:"Hoc lap trinh\nThat thu vi"},
  {p:"PHẦN 1 · PRINT",d:"Dễ",q:'In phép tính 5 + 7 bằng print(). Hãy để Python tính, không in chuỗi "5 + 7".',e:"12"},
  {p:"PHẦN 1 · PRINT",d:"Dễ",q:'In chính xác câu: "Python rat de hoc" (không in dấu ngoặc kép bao ngoài).',e:"Python rat de hoc"},
  {p:"PHẦN 1 · PRINT",d:"Dễ",q:'In ba từ Python, HTML, CSS trên cùng một dòng, cách nhau bởi dấu cách.',e:"Python HTML CSS"},
  {p:"PHẦN 1 · PRINT",d:"Vừa",q:'Dùng print() và tham số sep để in A-B-C trên một dòng.',e:"A-B-C"},
  {p:"PHẦN 1 · PRINT",d:"Vừa",q:'In dòng đầu là "Mon hoc", dòng thứ hai là "Tin hoc".',e:"Mon hoc\nTin hoc"},
  {p:"PHẦN 1 · PRINT",d:"Vừa",q:'Dùng một lệnh print() để in: 10, 20, 30 trên cùng dòng, ngăn cách bằng dấu phẩy và dấu cách.',e:"10, 20, 30"},
  // 11-15 logic print
  {p:"PHẦN 2 · LOGIC PRINT",d:"Vừa",q:'In kết quả biểu thức 8 * 3 - 4.',e:"20"},
  {p:"PHẦN 2 · LOGIC PRINT",d:"Vừa",q:'In kết quả biểu thức (15 + 5) / 4.',e:"5.0"},
  {p:"PHẦN 2 · LOGIC PRINT",d:"Vừa",q:'In kết quả biểu thức 2 ** 4 (lũy thừa).',e:"16"},
  {p:"PHẦN 2 · LOGIC PRINT",d:"Khó",q:'In kết quả biểu thức (100 - 25) // 3.',e:"25"},
  {p:"PHẦN 2 · LOGIC PRINT",d:"Khó",q:'Dùng print() để in kết quả của biểu thức: 10 > 3.',e:"True"},
  // 16-20 thực tế
  {p:"PHẦN 3 · BÀI TOÁN THỰC TẾ",d:"Vừa",q:'Một quyển vở giá 8.000 đồng. Mua 5 quyển. In tổng số tiền phải trả (chỉ in số).',e:"40000"},
  {p:"PHẦN 3 · BÀI TOÁN THỰC TẾ",d:"Vừa",q:'Bạn có 50.000 đồng, mua món đồ giá 32.000 đồng. In số tiền còn lại.',e:"18000"},
  {p:"PHẦN 3 · BÀI TOÁN THỰC TẾ",d:"Vừa",q:'Một hình chữ nhật dài 12 cm, rộng 5 cm. In diện tích hình chữ nhật.',e:"60"},
  {p:"PHẦN 3 · BÀI TOÁN THỰC TẾ",d:"Khó",q:'Có 3 hộp, mỗi hộp có 12 cây bút. In tổng số cây bút.',e:"36"},
  {p:"PHẦN 3 · BÀI TOÁN THỰC TẾ",d:"Khó",q:'Một quãng đường dài 150 km, đi trong 3 giờ. In vận tốc trung bình (km/h).',e:"50.0"},
  // 21-30 if else
  {p:"PHẦN 4 · IF ELSE",d:"Dễ",q:'Tạo biến age = 18. Nếu age >= 18, in "Du tuoi"; ngược lại in "Chua du tuoi".',e:"Du tuoi"},
  {p:"PHẦN 4 · IF ELSE",d:"Dễ",q:'Tạo biến n = 7. Nếu n > 0 in "So duong", ngược lại in "Khong phai so duong".',e:"So duong"},
  {p:"PHẦN 4 · IF ELSE",d:"Dễ",q:'Tạo biến temperature = 30. Nếu temperature > 25 in "Troi nong", ngược lại in "Troi mat".',e:"Troi nong"},
  {p:"PHẦN 4 · IF ELSE",d:"Vừa",q:'Tạo biến score = 8. Nếu score >= 5 in "Dat"; nếu không in "Chua dat".',e:"Dat"},
  {p:"PHẦN 4 · IF ELSE",d:"Vừa",q:'Tạo biến password = "python123". Nếu password == "python123" in "Dang nhap thanh cong", ngược lại in "Sai mat khau".',e:"Dang nhap thanh cong"},
  {p:"PHẦN 4 · IF ELSE",d:"Vừa",q:'Tạo biến number = -4. Nếu number < 0 in "Am"; nếu không in "Khong am".',e:"Am"},
  {p:"PHẦN 4 · IF ELSE",d:"Vừa",q:'Tạo biến hour = 14. Nếu hour < 12 in "Buoi sang", ngược lại in "Buoi chieu".',e:"Buoi chieu"},
  {p:"PHẦN 4 · IF ELSE",d:"Khó",q:'Tạo biến score = 9.5. Nếu score >= 8 in "Gioi"; nếu không in "Can co gang".',e:"Gioi"},
  {p:"PHẦN 4 · IF ELSE",d:"Khó",q:'Tạo biến a = 12, b = 9. Nếu a > b in a; ngược lại in b.',e:"12"},
  {p:"PHẦN 4 · IF ELSE",d:"Khó",q:'Tạo biến balance = 100000. Nếu balance >= 50000 in "Du tien"; ngược lại in "Thieu tien".',e:"Du tien"},
  // 31-35 logic if else
  {p:"PHẦN 5 · LOGIC IF ELSE",d:"Vừa",q:'Tạo x = 6 và y = 6. Nếu x == y in "Bang nhau", ngược lại in "Khac nhau".',e:"Bang nhau"},
  {p:"PHẦN 5 · LOGIC IF ELSE",d:"Vừa",q:'Tạo n = 15. Nếu n > 10 in "Lon hon 10", ngược lại in "Khong lon hon 10".',e:"Lon hon 10"},
  {p:"PHẦN 5 · LOGIC IF ELSE",d:"Khó",q:'Tạo age = 16. Nếu age >= 16 in "Du dieu kien"; ngược lại in "Chua du dieu kien".',e:"Du dieu kien"},
  {p:"PHẦN 5 · LOGIC IF ELSE",d:"Khó",q:'Tạo a = 4, b = 9, c = 7. Nếu a < b và a < c in "a nho nhat"; ngược lại in "a khong nho nhat".',e:"a nho nhat"},
  {p:"PHẦN 5 · LOGIC IF ELSE",d:"Khó",q:'Tạo n = 20. Nếu n >= 10 và n <= 30 in "Nam trong khoang"; ngược lại in "Ngoai khoang".',e:"Nam trong khoang"},
  // 36-40 advanced
  {p:"PHẦN 6 · NÂNG CAO",d:"Khó",q:'Tạo n = 8. Dùng n % 2 == 0 để kiểm tra. Nếu đúng in "So chan", ngược lại in "So le".',e:"So chan"},
  {p:"PHẦN 6 · NÂNG CAO",d:"Khó",q:'Tạo n = 13. Dùng n % 2 == 0 để kiểm tra. Nếu đúng in "So chan", ngược lại in "So le".',e:"So le"},
  {p:"PHẦN 6 · NÂNG CAO",d:"Khó",q:'Tạo n = 0. Nếu n == 0 in "Bang 0"; nếu n > 0 in "So duong"; còn lại in "So am".',e:"Bang 0"},
  {p:"PHẦN 6 · NÂNG CAO",d:"Khó",q:'Tạo year = 2024. Nếu year % 4 == 0 in "Chia het cho 4", ngược lại in "Khong chia het cho 4".',e:"Chia het cho 4"},
  {p:"PHẦN 6 · NÂNG CAO",d:"Khó",q:'Tạo n = 21. Nếu n chia hết cho cả 3 và 7 (n % 3 == 0 and n % 7 == 0) in "Chia het cho 3 va 7"; ngược lại in "Khong thoa man".',e:"Chia het cho 3 va 7"}
];

let current = 0;
let solved = new Set();
let pyodide = null;
let lastOutput = "";
let hasRun = false;

const $ = id => document.getElementById(id);
function showExercise(){
  const x = exercises[current];
  $("partLabel").textContent = x.p;
  $("difficulty").textContent = x.d;
  $("questionNumber").textContent = `Bài ${current+1}`;
  $("questionCount").textContent = `${String(current+1).padStart(2,"0")} / 40`;
  $("questionText").textContent = x.q;
  $("hintText").textContent = current < 10 ? "Gợi ý: print() dùng để hiển thị dữ liệu ra màn hình." :
    current < 20 ? "Gợi ý: Có thể đặt phép tính trực tiếp bên trong print()." :
    current < 35 ? "Gợi ý: Cấu trúc: if điều_kiện: ... else: ..." :
    "Gợi ý: Toán tử % lấy phần dư của phép chia.";
  $("codeInput").value = "";
  $("outputBox").textContent = "Kết quả sẽ hiển thị ở đây...";
  $("runStatus").textContent = "Chưa chạy";
  $("feedback").className = "feedback";
  $("feedback").textContent = "";
  hasRun = false;
  updateProgress();
}
function updateProgress(){
  $("progressText").textContent = `${solved.size} / 40`;
  $("progressBar").style.width = `${solved.size/40*100}%`;
  $("solvedText").textContent = `Đã hoàn thành: ${solved.size} bài `;
}
async function getPython(){
  if(!pyodide){
    $("runStatus").textContent = "Đang tải Python...";
    pyodide = await loadPyodide();
  }
  return pyodide;
}
async function runCode(){
  const code = $("codeInput").value;
  if(!code.trim()){
    $("outputBox").textContent = "Bạn chưa nhập code.";
    $("runStatus").textContent = "Chưa có code";
    hasRun = false;
    return;
  }
  $("runBtn").disabled = true;
  $("runBtn").textContent = "Đang chạy...";
  try{
    const py = await getPython();
    py.setStdout({batched: s => { lastOutput += s + "\n"; }});
    py.setStderr({batched: s => { lastOutput += s + "\n"; }});
    lastOutput = "";
    await py.runPythonAsync(code);
    lastOutput = lastOutput.replace(/\n+$/,"");
    $("outputBox").textContent = lastOutput || "(Code chạy thành công nhưng không có kết quả in ra.)";
    $("runStatus").textContent = "Chạy thành công";
    hasRun = true;
  }catch(err){
    lastOutput = "";
    $("outputBox").textContent = String(err).replace(/^PythonError: /,"");
    $("runStatus").textContent = "Lỗi code";
    hasRun = false;
  }finally{
    $("runBtn").disabled = false;
    $("runBtn").textContent = "▶ Chạy thử";
  }
}
$("runBtn").addEventListener("click",runCode);
$("resetBtn").addEventListener("click",()=>{
  $("codeInput").value="";
  $("outputBox").textContent="Đã xóa code. Hãy nhập lại.";
  $("runStatus").textContent="Chưa chạy";
  $("feedback").className="feedback";
  hasRun=false;
});
$("submitBtn").addEventListener("click",async()=>{
  if(!hasRun) await runCode();
  if(!hasRun){
    $("feedback").className="feedback bad";
    $("feedback").textContent="Code đang có lỗi hoặc chưa chạy được. Hãy sửa code rồi chạy thử lại.";
    return;
  }
  const actual = lastOutput.trim().toLowerCase();
  const expected = exercises[current].e.trim().toLowerCase();

  if (actual === expected) {
    solved.add(current);
    $("feedback").className="feedback good";
    $("feedback").textContent="✓ Chính xác! Bạn đã hoàn thành bài này.";
  }else{
    $("feedback").className="feedback bad";
    $("feedback").textContent=`Chưa đúng. Kết quả mong đợi: ${expected}. Hãy kiểm tra lại code nhé!`;
  }
  updateProgress();
});
$("prevBtn").addEventListener("click",()=>{if(current>0){current--;showExercise();}});
$("nextBtn").addEventListener("click",()=>{if(current<exercises.length-1){current++;showExercise();}});
document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();runCode();}
});
showExercise();
