const permissionGroups = [
  {
    read: "USUARIO_VER",
    dependent: [
      "USUARIO_CREAR",
      "USUARIO_EDITAR",
      "USUARIO_ELIMINAR",
      "USUARIO_RESTABLECER_CONTRASENA",
    ],
  },
  {
    read: "ROL_VER",
    dependent: ["ROL_CREAR", "ROL_EDITAR", "ROL_ELIMINAR"],
  },
];

export function togglePermission(
  selected: string[],
  code: string,
  checked: boolean,
): string[] {
  if (checked) {
    const group = permissionGroups.find(({ dependent }) =>
      dependent.includes(code),
    );
    return [...new Set([...selected, code, ...(group ? [group.read] : [])])];
  }

  const group = permissionGroups.find(({ read }) => read === code);
  return selected.filter(
    (item) => item !== code && !group?.dependent.includes(item),
  );
}

export function hasValidPermissionDependencies(selected: string[]): boolean {
  return permissionGroups.every(
    ({ read, dependent }) =>
      selected.includes(read) ||
      !dependent.some((code) => selected.includes(code)),
  );
}
