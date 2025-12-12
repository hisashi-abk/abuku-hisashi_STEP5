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

// グローバル変数
let addCount = 0;
const maxRows = 3;

// 設問4: テーブルへの追加
function addToTable() {
    const input = document.getElementById('inputText4');
    const text = input.value.trim();

    if (text === '') return;

    // 設問6の制限チェック
    checkAndEnforceMaxRows();

    // テーブルに新しい行を追加
    createTableRow(text);

    // カウントを更新
    updateAddCount();

    // ボタンの表示を更新
    updateAddButtonVisibility();

    // 入力欄をクリア
    input.value = '';
}

// 設問4: テーブル行の作成
function createTableRow(text) {
    const tableBody = document.getElementById('tableBody');
    const row = tableBody.insertRow();
    const cell1 = row.insertCell(0);
    const cell2 = row.insertCell(1);

    cell1.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '削除';
    deleteBtn.className = 'btn-danger';
    deleteBtn.onclick = function() {
        deleteRow(this);
    };
    cell2.appendChild(deleteBtn);
}

// 設問4: 追加回数の更新とボタン制御
function updateAddCount() {
    addCount++;
    document.getElementById('addCount').textContent = addCount;
}

function updateAddButtonVisibility() {
    const addButton = document.getElementById('addButton');
    if (addCount >= 3) {
        addButton.style.display = 'none';
    }
}

// 設問5: 削除機能
function deleteRow(btn) {
    const row = btn.parentNode.parentNode;
    removeTableRow(row);
    decrementAddCount();
    restoreAddButtonIfNeeded();
}

function removeTableRow(row) {
    row.parentNode.removeChild(row);
}

function decrementAddCount() {
    addCount--;
    document.getElementById('addCount').textContent = addCount;
}

function restoreAddButtonIfNeeded() {
    const addButton = document.getElementById('addButton');
    if (addCount < 3) {
        addButton.style.display = 'inline-block';
    }
}

// 設問6: テストデータ制限
function checkAndEnforceMaxRows() {
    const tableBody = document.getElementById('tableBody');
    if (tableBody.rows.length >= maxRows) {
        removeOldestRow();
    }
}

function removeOldestRow() {
    const tableBody = document.getElementById('tableBody');
    tableBody.deleteRow(0);
    addCount--;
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
