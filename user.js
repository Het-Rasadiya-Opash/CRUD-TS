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
var users = [];
function createUser(user) {
    users.push(user);
    console.log("User Created..", user);
}
function getUser() {
    return users;
}
function updateUser(id, updatedData) {
    var user = users.find(function (u) { return u.id === id; });
    if (!user) {
        console.log("User not found");
        return;
    }
    var updatedUser = __assign(__assign({}, user), updatedData);
    console.log("User updated:", updatedUser);
}
updateUser(1, { name: "user" });
function deleteUser(id) {
    users = users.filter(function (user) { return user.id === id; });
    console.log("Deleted User ".concat(id));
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
