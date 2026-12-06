const contents = [];

const search = document.getElementById("search");
const contentList = document.getElementById("content-list");

function displayContents(items) {
  contentList.innerHTML = "";

  if (items.length === 0) {
    contentList.textContent = "Henüz içerik bulunmuyor.";
    return;
  }

  items.forEach(item => {
    const card = document.createElement("article");
    card.textContent = item.title;
    contentList.appendChild(card);
  });
}

search.addEventListener("input", () => {
  const value = search.value.toLowerCase();

  const filtered = contents.filter(item =>
    item.title.toLowerCase().includes(value)
  );

  displayContents(filtered);
});

displayContents(contents);
