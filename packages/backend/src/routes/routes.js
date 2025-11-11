import healthRoutes from "./healthRoutes.js"
import notificacionRoutes from "./notificacionRoutes.js"
import usuarioRoutes from "./usuarioRoutes.js"
import pedidoRoutes from "./pedidoRoutes.js"
import productoRoutes from "./productoRoutes.js"
import categoriaRoutes from "./categoriaRoutes.js"
import authRoutes from "./authRoutes.js"

const routes = [
    healthRoutes,
    authRoutes,
    notificacionRoutes,
    usuarioRoutes,
    pedidoRoutes,
    productoRoutes,
    categoriaRoutes
]

export default routes