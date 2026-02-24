let players = [
  "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo",
  "P007-Đặng Văn G-Thủ môn",
];


function printTeamRoster() {
  console.log("===== DANH SÁCH ĐỘI BÓNG =====");
  
  players.forEach((player, index) => {
    let parts = player.split("-"); 
    let id = parts[0];
    let name = parts[1];
    let position = parts[2];
    
    console.log(`${index + 1}. ${id} | ${name} | ${position}`);
  });
}


function countPlayerByPosition(players) {
  let result = {};

  players.forEach(player => {
    let parts = player.split("-");
    let position = parts[2];

    if (result[position]) {
      result[position]++;
    } else {
      result[position] = 1;
    }
  });

  return result;
}
function hasGoalkeeper() {
  return players.some(player => {
    let parts = player.split("-");
    return parts[2] === "Thủ môn";
  });
}
printTeamRoster();

console.log("\nSố lượng theo vị trí:");
console.log(countPlayerByPosition(players));

console.log("\nĐội có thủ môn không?");
console.log(hasGoalkeeper());