function getItems() {
    var data = localStorage.getItem("items");
    return data ? JSON.parse(data) : [];
}
function saveItems(items) {
    localStorage.setItem("items", JSON.stringify(items));
}
function addItem() {
    var input = document.getElementById("itemInput");
    if (!input.value)
        return;
    var items = getItems();
    var newItem = {
        id: Date.now(),
        title: input.value,
    };
    items.push(newItem);
    saveItems(items);
    input.value = "";
    displayItems();
}
function displayItems() {
    var list = document.getElementById("itemList");
    var items = getItems();
    list.innerHTML = "";
    items.forEach(function (item) {
        var li = document.createElement("li");
        li.innerHTML = "\n      ".concat(item.title, "\n      <button onclick=\"editItem(").concat(item.id, ")\">Edit</button>\n      <button onclick=\"deleteItem(").concat(item.id, ")\">Delete</button>\n    ");
        list.appendChild(li);
    });
}
function editItem(id) {
    var items = getItems();
    var item = items.find(function (i) { return i.id === id; });
    if (!item)
        return;
    var updatedTitle = prompt("Edit item", item.title);
    if (updatedTitle) {
        item.title = updatedTitle;
        saveItems(items);
        displayItems();
    }
}
function deleteItem(id) {
    var items = getItems().filter(function (item) { return item.id !== id; });
    saveItems(items);
    displayItems();
}
document.getElementById("addBtn").addEventListener("click", addItem);
displayItems();
