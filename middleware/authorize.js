export function authorizeModification(req, res, next) {
    const role = req.user?.role;
    const targetUserId = Number(req.params.userId);
    const currentUserId = Number(req.user?.id);

    const isParent = role === "parent";
    const isSelfChild =
        role === "child" &&
        Number.isInteger(targetUserId) &&
        targetUserId === currentUserId;

    if (!isParent && !isSelfChild) {
        return res.status(403).json({ error: "Access denied" });
    }

    return next();
}