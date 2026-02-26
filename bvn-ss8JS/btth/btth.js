const squad = [

    ["Nguyen Van A", 10, "FW"],

    ["Tran Van B", 5, "MF"],

    ["Le Van C", 2, "DF"],

    ["Pham Van D", 12, "FW"],

    ["Hoang Van E", 0, "GK"],

    ["Dang Van F", 7, "MF"]

];

let choice;
do {
    choice = +prompt("----- FOOTBALL ANALYSTICS MENU -----\n"
        + "1. Xem danh sách cầu thủ\n"
        + "2. Tìm kiếm\n"
        + "3. Lọc theo vị trí\n"
        + "4. Tổng bàn thắng\n"
        + "5. Kiểm tra hiệu suất\n"
        + "6. Thoát");

    switch (choice) {
        case 1: {
            displaySquad();
            alert("Hiển thị thành công !");
            break;
        }

        case 2: {
            findSoccerplayer();
            alert("Tìm kiếm thành công !");
            break;
        }

        case 3: {
            filterSoccerplayerIndex();
            alert("Lọc theo vị trí thành công !");
            break;
        }

        case 4: {
            totalGoals();
            alert("Tính tổng bàn thắng thành công !");
            break;
        }

        case 5: {
            performanceTest();
            alert("Kiểm tra hiệu suất thành công !");
            break;
        }

        case 6: {
            console.log("Kết thúc chương trình !");
            break;
        }
        default: {
            alert("Lựa chọn không hợp lệ!");
        }
    }
} while (choice !== 6);

function displaySquad() {
    squad.forEach(player => {
        console.log(player[0] + " - " + player[1] + " bàn thắng - Vị trí: " + player[2]);
    });
}

function findSoccerplayer() {
    const playerName = prompt("Nhập tên cầu thủ cần tìm:").trim().toLowerCase();
    const foundPlayer = squad.find(player => player[0].toLowerCase().includes(playerName));
    if (foundPlayer) {
        console.log(
            foundPlayer[0] + " - " +
            foundPlayer[1] + " bàn thắng - Vị trí: " +
            foundPlayer[2]
        );
    } else {
        console.log("Không tìm thấy cầu thủ này!");
    }
}

function filterSoccerplayerIndex() {
    const position = prompt("Nhập vị trí cần lọc (FW, MF, DF, GK):");
    const filterPlayers = squad.filter(player => player[2] === position);
    if (filterPlayers.length > 0) {
        filterPlayers.forEach(player => {
            console.log(player[0] + " - " + player[1] + " bàn thắng - Vị trí: " + player[2]);
        });
    } else {
        console.log("Không tìm thấy cầu thủ ở vị trí này!");
    }
}

function totalGoals() {
    let total = squad.reduce((sum, player) => sum + player[1], 0);
    console.log(`=> Tổng số bàn thắng toàn đội: ${total} bàn`);
}

function performanceTest() {
    let hasZero = squad.some(p => p[1] === 0);
    let allScored = squad.every(p => p[1] > 0);
    console.log(hasZero ? "Có cầu thủ chưa ghi bàn." : "Không có cầu thủ nào chưa ghi bàn.");
    console.log(allScored ? "Tất cả cầu thủ đều đã ghi bàn." : "Không phải tất cả cầu thủ đều đã ghi bàn.");
}