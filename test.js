// 設問1: 入力と表示
function displayText() {
    const input = document.getElementById('inputText1');
    const displayArea = document.getElementById('displayArea1');
    const alert = document.getElementById('alert1');
    const text = input.value.trim();

    if (text === '') {
        alert.textContent = '入力値が空です。';
        displayArea.textContent = '';
    } else {
        alert.textContent = '';
        displayArea.textContent = text;
    }
}

// 設問2: 背景色の変更
let currentColorIndex = 0;
const colors = ['lightblue', 'lightgreen', 'lightcoral'];

function changeBackgroundColor() {
    currentColorIndex = (currentColorIndex + 1) % colors.length;
    const color = colors[currentColorIndex];
    document.body.style.backgroundColor = color;
    document.getElementById('colorDisplay').textContent = `現在の背景色: ${color}`;
}

// 設問3: ハイライトの切り替え
function toggleHighlight() {
    const area = document.getElementById('highlightArea');
    area.classList.toggle('highlight');
}

// ========== 設問4: テーブルへの追加 ==========
let addCount4 = 0;

function addToTable4() {
    const input = document.getElementById('inputText4');
    const text = input.value.trim();

    if (text === '') return;

    createTableRow4(text);
    updateAddCount4();
    updateAddButtonVisibility4();
    input.value = '';
}

function createTableRow4(text) {
    const tableBody = document.getElementById('tableBody4');
    const row = tableBody.insertRow();
    const cell1 = row.insertCell(0);
    const cell2 = row.insertCell(1);

    cell1.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '削除';
    deleteBtn.className = 'btn-danger';
    deleteBtn.onclick = function() {
        deleteRow4(this);
    };
    cell2.appendChild(deleteBtn);
}

function updateAddCount4() {
    addCount4++;
    document.getElementById('addCount4').textContent = addCount4;
}

function updateAddButtonVisibility4() {
    const addButton = document.getElementById('addButton4');
    if (addCount4 >= 3) {
        addButton.style.display = 'none';
    }
}

// ========== 設問5: 削除機能 ==========
function deleteRow4(btn) {
    const row = btn.parentNode.parentNode;
    removeTableRow4(row);
    decrementAddCount4();
    restoreAddButtonIfNeeded4();
}

function removeTableRow4(row) {
    row.parentNode.removeChild(row);
}

function decrementAddCount4() {
    addCount4--;
    document.getElementById('addCount4').textContent = addCount4;
}

function restoreAddButtonIfNeeded4() {
    const addButton = document.getElementById('addButton4');
    if (addCount4 < 3) {
        addButton.style.display = 'inline-block';
    }
}

// ========== 設問6: テストデータ制限 ==========
const maxRows = 3;

function addToTable6() {
    const input = document.getElementById('inputText6');
    const text = input.value.trim();

    if (text === '') return;

    checkAndEnforceMaxRows6();
    createTableRow6(text);
    input.value = '';
}

function checkAndEnforceMaxRows6() {
    const tableBody = document.getElementById('tableBody6');
    if (tableBody.rows.length >= maxRows) {
        removeOldestRow6();
    }
}

function removeOldestRow6() {
    const tableBody = document.getElementById('tableBody6');
    tableBody.deleteRow(0);
}

function createTableRow6(text) {
    const tableBody = document.getElementById('tableBody6');
    const row = tableBody.insertRow();
    const cell = row.insertCell(0);
    cell.textContent = text;
}

// 設問7: ループ表示
function displayLoop() {
    const consoleDiv = document.getElementById('console');
    consoleDiv.textContent = '';

    for (let i = 1; i <= 5; i++) {
        const message = `ループ回数: ${i}\n`;
        consoleDiv.textContent += message;
        console.log(`ループ回数: ${i}`);
    }
}
