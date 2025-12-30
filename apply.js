document.addEventListener('DOMContentLoaded', () => {
    const applyForm = document.getElementById('applyForm');

    applyForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const bullName = document.getElementById('bullName').value.trim();
        const ownerName = document.getElementById('ownerName').value.trim();
        const mobileNumber = document.getElementById('mobileNumber').value.trim();
        const place = document.getElementById('place').value.trim();
        const photoFile = document.getElementById('bullPhoto').files[0];

        // Basic Validation
        if (!bullName || !ownerName || !mobileNumber || !place || !photoFile) {
            Swal.fire('Error', 'Please fill all fields', 'error');
            return;
        }

        // Image Processing
        let photoBase64 = '';
        try {
            photoBase64 = await convertToBase64(photoFile);
        } catch (err) {
            console.error("Image Error", err);
            Swal.fire('Error', 'Failed to process image. Try a smaller file.', 'error');
            return;
        }

        // Create Request Object
        const newRequest = {
            requestId: Date.now(), // Unique ID for the request
            bullName,
            ownerName,
            mobileNumber,
            place,
            photo: photoBase64,
            status: 'pending',
            timestamp: new Date().toISOString()
        };

        // Save to Pending Queue in LocalStorage
        saveRequest(newRequest);

        // Success Feedback
        Swal.fire({
            icon: 'success',
            title: 'Application Submitted!',
            text: 'Your registration is pending approval. Please wait for Admin confirmation.',
            confirmButtonText: 'OK',
            confirmButtonColor: '#2E7D32'
        }).then(() => {
            applyForm.reset();
        });
    });

    function saveRequest(request) {
        const pendingRequests = JSON.parse(localStorage.getItem('jallikattu_pending') || '[]');
        pendingRequests.push(request);
        localStorage.setItem('jallikattu_pending', JSON.stringify(pendingRequests));
    }

    function convertToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }
});
