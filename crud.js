var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var items = [];
var createItem = function (newData) {
    var newItem = __assign({ id: Date.now() }, newData);
    items.push(newItem);
    return newItem;
};
var readAllItems = function () {
    return items;
};
var readItemById = function (id) {
    return items.find(function (item) { return item.id === id; });
};
var updateItem = function (id, updates) {
    var itemIndex = items.findIndex(function (item) { return item.id === id; });
    if (itemIndex > -1) {
        items[itemIndex] = __assign(__assign({}, items[itemIndex]), updates);
        return items[itemIndex];
    }
    return null;
};
var deleteItem = function (id) {
    var initialLength = items.length;
    items = items.filter(function (item) { return item.id !== id; });
    return items.length < initialLength;
};
createItem({ name: "item1", price: 100 });
console.log(readAllItems());
console.log(readItemById(Number(1768211241966)));
console.log(updateItem(1768211241966, {
    name: "rice",
    price: 200,
}));
