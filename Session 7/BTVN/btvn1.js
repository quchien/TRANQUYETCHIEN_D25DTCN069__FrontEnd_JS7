
let playerIds = [];
let playerPositions = [];

let amount;

do {
    amount = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng? "));
} while (amount <= 0);

function position(choice) {
    switch (choice) {
        case 1: return "Thủ môn";
        case 2: return "Hậu vệ";
        case 3: return "Tiền vệ";
        case 4: return "Tiền đạo";
        default: return null;
    }
}

for (let i = 0; i < amount; i++) {
    console.log(`Nhập cầu thủ ${i + 1}:`);

    let id;
    let isDuplicate;
    do {
        isDuplicate = false;
        id = prompt("Mã cầu thủ: ");
        for (let j = 0; j < playerIds.length; j++) {
            if (playerIds[j] === id) {
                console.log("Mã cầu thủ đã tồn tại, vui lòng nhập lại!");
                isDuplicate = true;
                break;
            }
        }
    } while (isDuplicate || !id);

    playerIds.push(id);
    let positionChoice;
    let positionName;

    do {
        positionChoice = Number(prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): "));
        positionName = position(positionChoice);
    } while (!positionName);

    playerPositions.push(positionName);
}

function printTeamRoster() {
    console.log(`Đội bóng hiện tại (${playerIds.length} cầu thủ):`);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
    }
}
function findPlayersByPosition(position) {
    let index = [];
    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            index.push(i);
        }
    }
    return index;
}

let searchChoice;
let searchPosition;
do {
    searchChoice = Number(prompt("Nhập vị trí cầu thủ muốn đếm (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): "));
    searchPosition = getPositionName(searchChoice);
} while (!searchPosition);
printTeamRoster();
let resultIndex = findPlayersByPosition(searchPosition);

console.log(`Số cầu thủ ở vị trí ${searchPosition}: ${resultIndex.length}`);
console.log(`Các chỉ số cầu thủ ở vị trí ${searchPosition}: ${resultIndex.join(", ")}`);