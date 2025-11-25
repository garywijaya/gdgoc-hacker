let currentPage = 1;

function loadBooks() {
  fetch(`https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1/book?page=${currentPage}&sort=newest`)
    .then(response => response.json())
    .then(data => {
      const container = document.getElementById("book-container");

      // Data buku ada di data.data (berdasarkan API BukuAcak)
      const books = data.data;

      if (!books || books.length === 0) {
        console.log("Tidak ada buku lagi.");
        return;
      }

      books.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
          <h3>${book.title}</h3>
          <p>${book.author || "Unknown author"}</p>
          <p>${book.year || ""}</p>
        `;

        container.appendChild(card);
      });

      currentPage++; // ➜ halaman berikutnya
    })
    .catch(err => console.error(err));
}

document.getElementById("load-more-btn").addEventListener("click", loadBooks);

// Load page 1
loadBooks();

