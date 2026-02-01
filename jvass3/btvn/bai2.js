let n = prompt("Hôm nay có bao nhiêu lượt trả sách?");
let tong = 0;
let muon = 0;

for (let i = 0; i < n; i++) {
  prompt("Tên người trả:");
  prompt("Tên sách:");

  let ngay = 0;

  while (ngay < 1) {
    ngay = prompt("Số ngày đã mượn:");
  }

  if (ngay <= 14) {
    alert("Trả đúng hạn");
  } else if (ngay <= 21) {
    alert("Trả muộn nhẹ");
    alert("Phạt nhắc nhở");
    muon++;
  } else {
    alert("Quá hạn nghiêm trọng");
    alert("Cần ghi biên bản phạt");
    muon++;
  }

  tong++;
}

alert("Tổng số lượt trả sách: " + tong);
alert("Số lượt trả muộn: " + muon);
 