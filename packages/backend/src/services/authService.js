import jwt from "jsonwebtoken";
import { TipoUsuario } from "../models/entities/usuario/tipoUsuario.js";
import { CredencialesInvalidas } from "../errors/credencialesInvalidas.js";
import { UsuarioExistente } from "../errors/usuarioExistente.js";

export class AuthService {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }

  async login(email, password) {
    const usuario =
      await this.usuarioRepository.buscarPorEmailConPassword(email);

    if (!usuario) throw new CredencialesInvalidas();

    const isMatch = await usuario.compararPassword(password);
    if (!isMatch) throw new CredencialesInvalidas();

    const payload = {
      id: usuario._id,
      tipo: usuario.tipo,
    };
    const expiresIn = process.env.JWT_EXPIRE ?? "8h";
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn,
    });

    usuario.password = undefined;
    return { usuario, token };
  }

  async registrar(datosRegistro) {
    const { nombre, email, password, telefono } = datosRegistro;

    const existeUsuario = await this.usuarioRepository.existeMail(email);
    if (existeUsuario) throw new UsuarioExistente();

    const nuevoUsuarioData = {
      nombre,
      email,
      password,
      telefono,
      tipo: TipoUsuario.COMPRADOR,
      activo: true,
      fechaAlta: new Date(),
    };

    const usuarioCreado = await this.usuarioRepository.crear(nuevoUsuarioData);

    const payload = {
      id: usuarioCreado._id,
      tipo: usuarioCreado.tipo,
    };
    const expiresIn = process.env.JWT_EXPIRE ?? "8h";
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn,
    });

    usuarioCreado.password = undefined;

    return { usuario: usuarioCreado, token };
  }
}
