
interface Item {
  id: number;
  name: string;
  price: number;
}

let items: Item[] = [];

const createItem = (newData: Omit<Item, "id">): Item => {
  const newItem: Item = {
    id: Date.now(),
    ...newData,
  };
  items.push(newItem);
  return newItem;
};

const readAllItems = (): Item[] => {
  return items;
};

const readItemById = (id: number): Item | undefined => {
  return items.find((item) => item.id === id);
};

const updateItem = (id: number, updates: Partial<Item>): Item | null => {
  const itemIndex: number = items.findIndex((item) => item.id === id);
  if (itemIndex > -1) {
    items[itemIndex] = { ...items[itemIndex], ...updates } as Item;
    return items[itemIndex];
  }
  return null;
};

const deleteItem = (id: number): boolean => {
  const initialLength = items.length;
  items = items.filter((item) => item.id !== id);
  return items.length < initialLength;
};

createItem({ name: "item1", price: 100 });
console.log(readAllItems());
console.log(readItemById(Number(1768211241966)));

console.log(
  updateItem(1768211241966, {
    name: "rice",
    price: 200,
  })
);
