
let playerIds = ["P001", "P002"];
let playerNames = ["Messi", "Ronaldo"];
let playerJerseyNumbers = [10, 7];

function printTeamRoster() {
    console.log(`DANH SÁCH ĐỘI BÓNG `);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(
            `${i + 1}. Mã: ${playerIds[i]} | Tên: ${playerNames[i]} | Số áo: ${playerJerseyNumbers[i]}`
        );
    }
}

function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    let index = playerIds.indexOf(playerId);

    if (index === -1) {
        return false; 
    }

    playerNames[index] = newName;
    playerJerseyNumbers[index] = newJerseyNumber;
    return true; 
}
printTeamRoster();

let inputId = prompt("Nhập mã cầu thủ muốn cập nhật");

if (playerIds.includes(inputId)) {
    let newName = prompt("Nhập tên mới cho cầu thủ:");

    let newJerseyNumber;
    do {
        newJerseyNumber = Number(prompt("Nhập số áo mới (1-99):"));
    } while (newJerseyNumber < 1 || newJerseyNumber > 99 || isNaN(newJerseyNumber));

    let result = updatePlayerNameAndJersey(inputId, newName, newJerseyNumber);

    if (result) {
        console.log("Cập nhật thành công!");
        printTeamRoster();
    }
} else {
    console.log("Không tìm thấy cầu thủ với mã này!");
}