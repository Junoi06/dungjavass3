let n = prompt("Có bao nhiêu lượt mượn sách?");
let dem = 0;

for (let i = 0; i < n; i++) {
  let ngay = prompt("Số ngày mượn:");
  if (ngay > 14) {
    alert("Cảnh báo: mượn quá 14 ngày");
  } else {
    alert("Mượn thành công");
  }
  dem++;
}
alert("Tổng số lượt mượn: " + dem);