import { UsuarioModel } from "../schemas/UsuarioSchema";

export class AuthRepository {
  async buscarPorEmail(email) {
    return await UsuarioModel.findOne({ email: email.toLowerCase() });
  }

  async buscarPorEmailYPassword(email, password) {
    const usuario = await this.buscarPorEmail(email);
    if (!usuario || !usuario.activo) return null;

    const passwordValido = await usuario.compararPassword(password);
    return passwordValido ? usuario : null;
  }

  async actualizarTokenReset(email, token, expires) {
    return await UsuarioModel.findOneAndUpdate(
      { email: email.toLowerCase() },
      { passwordResetToken: token, passwordResetExpires: expires },
      { new: true }
    );
  }
}
