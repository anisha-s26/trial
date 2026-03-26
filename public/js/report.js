document.addEventListener('DOMContentLoaded', () => {
    const reportForm = document.querySelector('form');
    const imageInput = document.querySelector('input[type="file"]');
    const submitBtn = document.querySelector('button[type="submit"]');

    // 1. Image Preview Logic
    // Shows the user what they selected before they upload it
    imageInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                // Look for an existing preview or create one
                let preview = document.getElementById('imagePreview');
                if (!preview) {
                    preview = document.createElement('img');
                    preview.id = 'imagePreview';
                    preview.style.width = '100%';
                    preview.style.height = '200px';
                    preview.style.objectFit = 'cover';
                    preview.style.borderRadius = '12px';
                    preview.style.marginTop = '15px';
                    preview.style.border = '1px solid var(--border)';
                    imageInput.after(preview);
                }
                preview.src = e.target.result;
            }
            reader.readAsDataURL(file);
        }
    });

    // 2. Loading State Logic
    // Prevents double-clicking and shows the user the upload is happening
    reportForm.addEventListener('submit', () => {
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';
        submitBtn.style.opacity = '0.7';
        submitBtn.style.pointerEvents = 'none';
    });
});