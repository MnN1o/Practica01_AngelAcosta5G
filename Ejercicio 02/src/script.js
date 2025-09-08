// Ejercicio 2: Inmutabilidad de `const`

// 1. Declara la constante `PI`
const PI = 3.14;
// 2. Intenta reasignar `PI` (esto debería causar un error)
const PI = 3.14159;
// 3. Declara un objeto `circle`
const Circle = {
  radius: 10,
};
// 4. Modifica la propiedad `radius` de `circle`
const Circle = {
  radius: 15,
};
// ¿Qué valor esperas para `radius`?
// Que se siga manteniendo como 10, ya que el valor de la propiedad ya ha sido definido antes como una constante. //
