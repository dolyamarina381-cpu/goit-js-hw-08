const images = [
  {
    preview: './images/2bab8cd41bcc5a2255da522ea2a79402020a7d5d.jpg',
    original: './images/2bab8cd41bcc5a2255da522ea2a79402020a7d5d.jpg',
    description: 'Image 1',
  },
  {
    preview: './images/390fd68d955549ff429e815e5e2bade820721376.jpg',
    original: './images/390fd68d955549ff429e815e5e2bade820721376.jpg',
    description: 'Image 2',
  },
  {
    preview: './images/48be88f71998c160dc2be34a63b3f2183392ff8b.jpg',
    original: './images/48be88f71998c160dc2be34a63b3f2183392ff8b.jpg',
    description: 'Image 3',
  },
  {
    preview: './images/5dde46220907ed8fd691000bbe73fee51101d8ee.jpg',
    original: './images/5dde46220907ed8fd691000bbe73fee51101d8ee.jpg',
    description: 'Image 4',
  },
  {
    preview: './images/7391477de6356a31941e3cc31c991e67894bb945.jpg',
    original: './images/7391477de6356a31941e3cc31c991e67894bb945.jpg',
    description: 'Image 5',
  },
  {
    preview: './images/c9a704d1391760494c3ad88cab833c525eb33d6c.jpg',
    original: './images/c9a704d1391760494c3ad88cab833c525eb33d6c.jpg',
    description: 'Image 6',
  },
];

const gallery = document.querySelector('.gallery');

// ✅ створення розмітки
const markup = images
  .map(
    ({ preview, original, description }) => `
<li class="gallery-item">
  <a class="gallery-link" href="${original}">
    <img
      class="gallery-image"
      src="${preview}"
      data-source="${original}"
      alt="${description}"
    />
  </a>
</li>`
  )
  .join('');

gallery.insertAdjacentHTML('beforeend', markup);

// ✅ делегування
gallery.addEventListener('click', onGalleryClick);

function onGalleryClick(event) {
  event.preventDefault();

  const img = event.target;

  if (!img.classList.contains('gallery-image')) return;

  const largeImage = img.dataset.source;

  // ✅ модалка
  const instance = basicLightbox.create(`
    <img src="${largeImage}" width="1280">
  `);

  instance.show();
}