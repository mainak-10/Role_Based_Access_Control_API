const permissions = {
  admin: [
    "product:create",
    "product:read",
    "product:update",
    "product:delete"
  ],
  moderator: [
    "product:read",
    "product:update"
  ],
  user: [
    "product:read"
  ]
};

module.exports = (requiredPermission) => {
  return (req, res, next) => {
    const role = req.user.role;
    const allowed = permissions[role] || [];

    if (!allowed.includes(requiredPermission)) {
      return res.status(403).json({ msg: "Permission denied" });
    }

    next();
  };
};
