const addbookForm = document.getElementById("addbookForm");
const bookList = document.getElementById("bookList");
window.onload = displayBooks;

async function displayBooks() {
    try {
    const res = await fetch("http://localhost:3000/books");
    const books = await res.json()

    bookList.innerHTML = books
      .map(
        (b) =>
          `<li>${b.title} by ${b.author} - $${b.price}
          <button onclick="editBook('${b._id}', '${b.title}', '${b.author}', ${b.price})">Edit</button>
     <button class="delete-btn" onclick="deleteBook('${b._id}')">Delete</button>
      </li>`
      )
      .join("");
} catch (error) {
    console.error("Error fetching books:",error);
}
}


async function deleteBook(id) {
  const confirmed = confirm("Are you sure you want to delete this book?");
  if (!confirmed) return;
 try{
  await fetch(`http://localhost:3000/books/${id}`, {
    method: "DELETE",
  });

  // Refresh the book list after deletion
  displayBooks();
} catch (error) {
    console.error("Error deleting book", error);
}
}

function editBook(id, oldTitle, oldAuthor, oldPrice) {
  const newTitle = prompt("Edit title:", oldTitle);
  const newAuthor = prompt("Edit author:", oldAuthor);
  const newPrice = prompt("Edit price:", oldPrice);

  if (!newTitle || !newAuthor || isNaN(newPrice)) {
    alert("Invalid input");
    return;
  }

  fetch(`http://localhost:3000/books/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: newTitle,
      author: newAuthor,
      price: parseFloat(newPrice),
    }),
  })
    .then((res) => res.json())
    .then(() => displayBooks());
}

addBookForm.addEventListener("submit", async (event) =>{
    event.preventDefault();

    const titleInput = document.getElementById("title");
    const authorInput = document.getElementById("author");
    const priceInput= document.getElementById("price");

    const bookData = {
        title: titleInput.value,
        author: authorInput.value,
        price: parseFloat(priceInput.value)
    };

    try{
     const res = await fetch("http://localhost:3000/books", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
 },
    body: JSON.stringify(bookData)
});
    const newBook = await res.json();

    titleInput.value = '';
    authorInput.value = '';
    priceInput.value = '';
    
    displayBooks();
} catch (error) {
    console.error("Error adding book:", error);
}
});