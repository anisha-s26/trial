document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('searchBtn');
    const idInput = document.getElementById('idInput');
    const resultBox = document.getElementById('idResult');

    searchBtn.onclick = async () => {
        const idValue = idInput.value.trim();
        if (!idValue) return alert("Please enter an ID number");

        try {
            const res = await fetch('/api/search-id', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idNumber: idValue })
            });
            
            const data = await res.json();
            resultBox.style.display = 'block';

            if (data.found) {
                resultBox.style.background = 'rgba(16, 185, 129, 0.2)';
                resultBox.style.border = '1px solid #10b981';
                resultBox.innerHTML = `<strong>✅ Match Found!</strong> Your card is safe at: ${data.location}`;
            } else {
                resultBox.style.background = 'rgba(239, 68, 68, 0.2)';
                resultBox.style.border = '1px solid #ef4444';
                resultBox.innerHTML = `❌ No match found. Please check back later.`;
            }
        } catch (err) {
            console.error("Search failed:", err);
        }
    };
});