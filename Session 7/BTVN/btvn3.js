
let players = [];

let amount = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

for (let i = 0; i < amount; i++) {

    let code;
    let isDuplicate;

    do {
        isDuplicate = false;
        code = prompt("Nhập mã cầu thủ:");

        for (let player of players) {
            let arr = player.split("-");
            if (arr[0] === code) {
                isDuplicate = true;
                alert("Mã đã tồn tại! Nhập lại.");
                break;
            }
        }

    } while (isDuplicate);

    let name;
    do {
        name = prompt("Nhập tên cầu thủ:");
        if (name.trim() === "") {
            alert("Tên không được để trống!");
        }
    } while (name.trim() === "");

    let positionChoice = Number(prompt(
        "Chọn vị trí:1. Thủ môn -2. Hậu vệ - 3. Tiền vệ - 4. Tiền đạo"
    ));

    let position;
    switch (positionChoice) {
        case 1:
            position = "Thủ môn";
            break;
        case 2:
            position = "Hậu vệ";
            break;
        case 3:
            position = "Tiền vệ";
            break;
        case 4:
            position = "Tiền đạo";
            break;
        default:
            position = "Chưa xác định";
    }
    players.push(`${code}-${name}-${position}`);
}
function printTeamRoster() {
    console.log("===== DANH SÁCH ĐỘI BÓNG =====");

    for (let i = 0; i < players.length; i++) {
        let arr = players[i].split("-");
        console.log(
            `${i + 1}. Mã: ${arr[0]} | Tên: ${arr[1]} | Vị trí: ${arr[2]}`
        );
    }
}

function pushPlayer(name, position) {

    let newCode = "P" + String(players.length + 1).padStart(3, "0");

    players.push(`${newCode}-${name}-${position}`);

    console.log("Đã thêm cầu thủ thành công!");
}
printTeamRoster();

pushPlayer("Nguyễn Văn C", "Tiền đạo");

printTeamRoster();