interface Item {
  id: number;
  title: string;
}

function getItems(): Item[] {
  const data = localStorage.getItem("items");
  return data ? JSON.parse(data) : [];
}

function saveItems(items: Item[]): void {
  localStorage.setItem("items", JSON.stringify(items));
}

function addItem(): void {
  const input = document.getElementById("itemInput") as HTMLInputElement;
  if (!input.value) return;

  const items = getItems();

  const newItem: Item = {
    id: Date.now(),
    title: input.value,
  };

  items.push(newItem);
  saveItems(items);
  input.value = "";
  displayItems();
}

function displayItems(): void {
  const list = document.getElementById("itemList") as HTMLUListElement;
  const items = getItems();

  list.innerHTML = "";

  items.forEach((item: Item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.title}
      <button onclick="editItem(${item.id})">Edit</button>
      <button onclick="deleteItem(${item.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}

function editItem(id: number): void {
  const items = getItems();
  const item = items.find((i) => i.id === id);

  if (!item) return;

  const updatedTitle = prompt("Edit item", item.title);
  if (updatedTitle) {
    item.title = updatedTitle;
    saveItems(items);
    
    displayItems();
  }
}

function deleteItem(id: number): void {
  const items = getItems().filter((item) => item.id !== id);
  saveItems(items);
  displayItems();
}

document.getElementById("addBtn")!.addEventListener("click", addItem);

displayItems();
