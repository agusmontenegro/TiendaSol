export class AuthController {
  constructor(authService) {
    this.authService = authService;
  }
  async login(req, res) {
    const { email, password } = req.body;
    const { usuario, token } = await this.authService.login(email, password);
    res.status(200).json({ usuario, token });
  }
  async registrar(req, res) {
    const { nombre, email, password, telefono } = req.body;

    const { usuario, token } = await this.authService.registrar({
      nombre,
      email,
      password,
      telefono,
    });

    res.status(201).json({
      usuario,
      token,
    });
  }
}
