function showEmotion(emotion) {
    const data = {
        buon: "Bạn có thể cảm thấy mệt mỏi, chán nản → Hãy nghỉ ngơi và chia sẻ với ai đó.",
        lo_lang: "Tim đập nhanh, suy nghĩ nhiều → Hít thở sâu, viết ra lo lắng.",
        tuc_gian: "Khó kiểm soát cảm xúc → Tạm dừng, đi bộ nhẹ.",
        so_hai: "Bất an, run → Nhắc mình rằng bạn đang an toàn.",
        trong_rong: "Không cảm xúc → Kết nối với thiên nhiên."
    };

    document.getElementById("emotion-detail").innerText = data[emotion];
}

function sendMessage() {
    const input = document.getElementById("userInput").value;
    fetch("/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({message: input})
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("chat").innerHTML +=
            `<p><b>Bạn:</b> ${input}</p>
             <p><b>AI:</b> ${data.reply}</p>`;
    });
}
