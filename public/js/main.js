async function fetchItems() {
    const grid = document.getElementById('itemGrid');
    try {
        const response = await fetch('/api/items');
        const items = await response.json();

        if (items.length === 0) {
            grid.innerHTML = `<div class="glass-panel">No items reported yet.</div>`;
            return;
        }

        grid.innerHTML = items.map((item, index) => `
            <div class="item-card" style="animation-delay: ${index * 0.1}s">
                <div class="img-container">
                    <img src="/uploads/${item.image || 'placeholder.jpg'}" 
                         onerror="this.src='https://via.placeholder.com/300'">
                </div>
                <div class="card-info">
                    <span class="badge ${item.type.toLowerCase()}">${item.type}</span>
                    <h3>${item.title}</h3>
                    <p><i class="fas fa-map-marker-alt"></i> ${item.location}</p>
                    <button class="btn-primary">View Details</button>
                </div>
            </div>
        `).join('');
    } catch (err) {
        console.error("Fetch error:", err);
    }
}

document.addEventListener('DOMContentLoaded', fetchItems);