document.addEventListener('DOMContentLoaded', () => {
  const reportForm = document.getElementById('reportForm');
  if (!reportForm) return;

  const previewArea = document.getElementById('preview');

  // Image preview
  const imageInput = document.getElementById('imageInput');
  if (imageInput && previewArea) {
    imageInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) {
        previewArea.innerHTML = '';
        return;
      }
      const img = document.createElement('img');
      img.src = URL.createObjectURL(file);
      img.onload = () => URL.revokeObjectURL(img.src);
      previewArea.innerHTML = '';
      previewArea.appendChild(img);
    });
  }

  reportForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = (document.getElementById('issueTitle') || {}).value || '';
    const type = (document.getElementById('pollutionType') || {}).value || '';
    const desc = (document.getElementById('description') || {}).value || '';

    if (!title.trim() || !type || !desc.trim()) {
      alert('Please complete the required fields (title, type, description).');
      return;
    }

    // Simulate submit
    alert('Complaint Submitted Successfully');
    reportForm.reset();
    if (previewArea) previewArea.innerHTML = '';
    // In a real app, send data to server here
  });
});