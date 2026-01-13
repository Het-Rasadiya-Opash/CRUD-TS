interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

let users: User[] = [];

function createUser(user: User): void {
  users.push(user);
  console.log("User Created..", user);
}

function getUser(): User[] {
  return users;
}

function updateUser(id: number, updatedData: Partial<User>): void {
  const user = users.find((u) => u.id === id);
  if (!user) {
    console.log("User not found");
    return;
  }
  const updatedUser = { ...user, ...updatedData };
  console.log("User updated:", updatedUser);
}

updateUser(1, { name: "user" });

function deleteUser(id: number): void {
  users = users.filter((user) => user.id === id);
  console.log(`Deleted User ${id}`);
}

createUser({
  id: 1,
  name: "Ali",
  email: "ali@example.com",
  isActive: true,
});

createUser({
  id: 2,
  name: "Sara",
  email: "sara@example.com",
  isActive: false,
});

console.log("All Users:", getUser());

updateUser(1, { name: "Ali Khan", isActive: false });
deleteUser(2);

console.log("Remaining Users:", getUser());
