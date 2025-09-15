import fs from "node:fs/promises";
import path from "node:path";

export class UsuarioRepository {
    static usuarioPath = path.join("src/data", "usuarios.json");

    constructor(usuarioMapper) {
        this.usuarioMapper = usuarioMapper;
    }

    async buscarPorId(id) {
        const usuarios = await this.buscarTodos({});
        return usuarios.find((u) => u.id === Number(id));
    }

    async buscarTodos(filtros) {
        const { nombre, tipo } = filtros;
        const data = await fs.readFile(UsuarioRepository.usuarioPath);
        const dataObjects = await JSON.parse(data);

        let usuariosADevolver = this.usuarioMapper.mapToUsuarios(dataObjects);

        if (nombre) {
            usuariosADevolver = this.nombreParecidoA(nombre, usuariosADevolver);
        }
        if (tipo) {
            usuariosADevolver = this.tipoIgualA(tipo, usuariosADevolver);
        }

        return usuariosADevolver;
    }

    async buscarPorPagina(page, limit, filtros) {
        const offset = (page - 1) * limit
        const usuarios = await this.buscarTodos(filtros)
        return usuarios.slice(offset, offset + limit)
    }

    async contarTodos() {
        const usuarios = await this.buscarTodos({});
        return usuarios.length;
    }

    async crear(usuario) {
        const usuarios = await this.buscarTodos({});
        usuario.id = usuarios.length + 1;
        usuarios.push(usuario);
        await fs.writeFile(UsuarioRepository.usuarioPath, JSON.stringify(usuarios));
        return usuario;
    }

    async eliminar(id) {
        const usuarios = await this.buscarTodos({});
        const indice = usuarios.findIndex((u) => u.id === Number(id));

        if (indice === -1)
            return null;

        const usuario = usuarios[indice];
        usuarios.splice(indice, 1);
        await fs.writeFile(UsuarioRepository.usuarioPath, JSON.stringify(usuarios));
        return usuario;
    }

    nombreParecidoA(nombre, usuarios) {
        return usuarios.filter((u) => u.nombre.toLowerCase().includes(nombre.toLowerCase()));
    }

    tipoIgualA(tipo, usuarios) {
        return usuarios.filter((u) => u.tipo.toLowerCase() === tipo.toLowerCase());
    }
}