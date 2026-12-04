function isValidUsername(username) {
    if (typeof username !== "string") {
        return false;
    }

    if (username.length >= 4 && username.length <= 16) {
        return true;
    }

    return false;
}