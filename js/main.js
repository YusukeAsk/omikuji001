// おみくじの結果を格納する配列
const omikujiResults = ['大吉', '中吉', '小吉', '吉', '凶'];

// ボタンのクリックイベント
document.getElementById('draw-button').addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * omikujiResults.length);
    const result = omikujiResults[randomIndex];
    
    document.getElementById('result').textContent = `結果: ${result}`;
});
