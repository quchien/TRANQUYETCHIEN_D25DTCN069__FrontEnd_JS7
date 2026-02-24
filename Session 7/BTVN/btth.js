
let players = [];
let goals = [];

function addPlayer(name, goal) {
    players.push(name);
    goals.push(goal);
    console.log(`=> Đã thêm ${name} thành công.`);
}

function showSquad() {
    if (players.length === 0) {
        console.log("Danh sách đội bóng đang trống.");
        return;
    }

    for (let i = 0; i < players.length; i++) {
        console.log(`${i + 1}. ${players[i]} - ${goals[i]} bàn`);
    }
}

const getTotalGoals = function() {
    let total = 0;
    for (let goal of goals) {
        total += goal;
    }
    return total;
};

function findMostGoals(goalsArray) {
    if (goalsArray.length === 0) {
        return 0;
    }

    let max = goalsArray[0];
    for (let goal of goalsArray) {
        if (goal > max) {
            max = goal;
        }
    }
    return max;
}
    let choice;
    do {
        console.log(` QUẢN LÝ ĐỘI BÓNG 
        1. Nhập cầu thủ mới
        2. Xem danh sách đội hình
        3. Xem thành tích toàn đội
        4. Tìm Vua phá lưới"
        0. Thoát`);

        choice = Number(prompt("Người dùng chọn: "));

        switch (choice) {
            case 1:
                let name = prompt("Nhập tên: ");
                let goal = Number(prompt("Nhập số bàn thắng: "));
                addPlayer(name, goal);
                break;

            case 2:
                showSquad();
                break;

            case 3:
                let total = getTotalGoals();
                console.log(`=> Tổng số bàn thắng của cả đội là: ${total} bàn.`);
                break;

            case 4:
                let maxGoals = findMostGoals(goals);
                console.log(`=> Vua phá lưới hiện tại ghi được: ${maxGoals} bàn.`);
                break;

            case 0:
                console.log("Thoát chương trình.");
                break;

            default:
                console.log("Lựa chọn không hợp lệ!");
        }

    } while (choice !== 0);