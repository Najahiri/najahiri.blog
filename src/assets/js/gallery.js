
// Get the modal by id
var modal = document.getElementById("modal");

// Get the modal image tag
var modalImg = document.getElementById("modal-img");

// Get the content div
const contentDiv = document.getElementById("content");

// this function is called when a small image is clicked
document.addEventListener('click', (event) => {
  if (event.target.tagName === 'IMG' && contentDiv.contains(event.target)) {
    showModal(event.target.src);
  }
});

function showModal(src) {
  modal.classList.remove('hidden');
  modalImg.src = src;
}

// this function is called when the close button is clicked
function closeModal() {
  modal.classList.add('hidden');
}

// Add this to your existing JS
modal.addEventListener('click', (event) => {
  // If the user clicks the black backdrop (#modal) 
  // and NOT the image inside it, close it.
  if (event.target === modal) {
    closeModal();
  }
});