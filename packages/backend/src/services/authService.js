import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";

export class AuthService {
  constructor(usuarioRepository, authRepository) {
    this.usuarioRepository = usuarioRepository;
    this.authRepository = authRepository;
  }

  async registrar(nuevoUsuarioJSON) {
    const usuarioExistente = await this.authRepository.buscarPorEmail(
      nuevoUsuarioJSON.email
    );
    if (usuarioExistente) throw new Error("El email ya está registrado");

    const nuevoUsuario = await this.usuarioRepository.crear({
      ...nuevoUsuarioJSON,
      tipo: nuevoUsuarioJSON.tipo || TipoUsuario.COMPRADOR,
    });

    return this.generarTokenAutenticacion(nuevoUsuario);
  }

  async login(email, password) {
    const usuario = await this.authRepository.buscarPorEmailYPassword(
      email,
      password
    );
    if (!usuario) {
      throw new Error("Credenciales inválidas");
    }

    usuario.ultimaConexion = new Date();
    await usuario.save();

    return this.generarTokenAutenticacion(usuario);
  }

  generarTokenAutenticacion(usuario) {
    const payload = {
      id: usuario._id,
      email: usuario.email,
      tipo: usuario.tipo,
      nombre: usuario.nombre,
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET || "tu_secreto_aqui",
      {
        expiresIn: process.env.JWT_EXPIRES || "24h",
      }
    );

    return {
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        tipo: usuario.tipo,
      },
    };
  }

  // TODO métodos para recuperación de contraseña, etc.
}
