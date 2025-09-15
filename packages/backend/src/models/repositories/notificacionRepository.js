import fs from "node:fs/promises";
import path from "node:path";

export class NotificacionRepository {
  static notificacionPath = path.join("src/data", "notificaciones.json");

  constructor(notificacionMapper) {
    this.notificacionMapper = notificacionMapper;
  }

  async buscarPorId(notificacionId) {
    const notificaciones = await this.buscarTodos({});
    return notificaciones.find((n) => n.id === Number(notificacionId));
  }

  async crear(notificacion) {
    const notificaciones = await this.buscarTodos({});
    notificacion.id = notificaciones.length + 1;
    notificaciones.push(notificacion);

    await fs.writeFile(
      NotificacionRepository.notificacionPath,
      JSON.stringify(notificaciones)
    );

    return notificacion;
  }

  async modificar(notificacionId, notificacionModificada) {
    const notificaciones = await this.buscarTodos({});
    const indice = notificaciones.findIndex((n) => n.id === Number(notificacionId));

    if (indice === -1)
      return null;

    const notificacionActualizada = {
      ...notificaciones[indice],
      ...notificacionModificada,
    };

    notificaciones[indice] = notificacionActualizada;

    await fs.writeFile(
      NotificacionRepository.notificacionPath,
      JSON.stringify(notificaciones)
    );

    return notificacionActualizada;
  }

  async eliminar(notificacionId) {
    const notificaciones = await this.buscarTodos({});
    const indice = notificaciones.findIndex((n) => n.id === Number(notificacionId));

    if (indice === -1)
      return null;

    const notificacion = notificaciones[indice];
    notificaciones.splice(indice, 1);

    await fs.writeFile(
      NotificacionRepository.notificacionPath,
      JSON.stringify(notificaciones)
    );

    return notificacion;
  }

  async buscarTodos(filtros) {
    const { leidas } = filtros
    const data = await fs.readFile(NotificacionRepository.notificacionPath);
    const dataObjects = await JSON.parse(data);

    let notificacionesADevolver = this.notificacionMapper.mapToNotificaciones(dataObjects);

    if (leidas) {
      notificacionesADevolver = this.filtrarLeidas(notificacionesADevolver);
    }
    else {
      notificacionesADevolver = this.filtrarNoLeidas(notificacionesADevolver);
    }

    return notificacionesADevolver
  }

  async buscarPorPagina(page, limit, filtros) {
    const offset = (page - 1) * limit
    const notificaciones = await this.buscarTodos(filtros)
    return notificaciones.slice(offset, offset + limit)
  }

  filtrarLeidas(notificaciones) {
    return notificaciones.filter(n => n.leidas);
  }

  filtrarNoLeidas(notificaciones) {
    return notificaciones.filter(n => !n.leidas);
  }

}