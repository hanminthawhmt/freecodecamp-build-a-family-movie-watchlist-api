const blacklist = new Set();

export function blacklistToken(token) {
    blacklist.add(token);
}

export function isBlackListed(token) {
    return blacklist.has(token);
}