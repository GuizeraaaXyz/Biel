exports.requireAdmin = (req, res, next) => {
  const role = req.user?.nivel_acesso;
  if (role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Acesso negado'
    });
  }

  next();
};
