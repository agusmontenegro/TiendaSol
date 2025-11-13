import jwt from "jsonwebtoken";

const tieneAuthHeaderValido = (headers) => {
  return headers.authorization && headers.authorization.startsWith("Bearer");
};

export const verificarToken = (req, res, next) => {
  console.log("entre a verificar el token")
  let token;
  if (tieneAuthHeaderValido(req.headers))
    token = req.headers.authorization.split(" ")[1];

  if (!token)
    return res.status(401).json({ mensaje: "No autorizado. Token faltante." });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    console.log("decodee el token")
    next();
  } catch (error) {
    return res.status(401).json({ mensaje: "Token inválido o expirado." });
  }
};

export const restringirA = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!rolesPermitidos.includes(req.usuario.tipo)) {
      return res
        .status(403)
        .json({ mensaje: "No tienes permisos para realizar esta acción." });
    }
    next();
  };
};
