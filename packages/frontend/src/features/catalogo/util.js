const getNumericParam = (searchParams, key) => {
  const value = searchParams.get(key);
  if (!value) return undefined;
  const num = Number(value);
  return !isNaN(num) ? num : undefined;
};

export const FiltrosIniciales = {
  precioMaximo: undefined,
  precioMinimo: undefined,
  termino: undefined,
  categorias: [],
  page: 1,
  limit: 8,
};

export const parseFiltros = (searchParams) => {
  const page = getNumericParam(searchParams, "page");

  return {
    ...FiltrosIniciales,
    categorias: searchParams.getAll("categorias"),
    termino: searchParams.get("termino") || undefined,
    precioMinimo: getNumericParam(searchParams, "precioMinimo"),
    precioMaximo: getNumericParam(searchParams, "precioMaximo"),
    page: page && page > 0 ? page : 1,
  };
};

export const ordenamientos = {
  "most-recent": { value: "most-recent", label: "Más Reciente" },
  "precio-asc": { value: "precio-asc", label: "Menor precio" },
  "precio-desc": { value: "precio-desc", label: "Mayor precio" },
  "titulo-asc": { value: "titulo-asc", label: "Nombre (A-Z)" },
  "titulo-desc": { value: "titulo-desc", label: "Nombre (Z-A)" },
};
