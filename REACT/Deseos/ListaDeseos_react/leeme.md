En esta versión del proyecto, quiero terminarlo, incluyendo todas las funcionalidades de la página (y asi me evito fallos del directo.) No obstante, iré apuntando todas las cosas conlas que me pegue.

1.  Acordaos que a los componentes ya les pasamos las props, aunque no las nombremos

```js

    export default function DeseoList(Props) {

```

Por tanto, si queremos pasarle un parametro, o una función callback, necesitamos "pegarlo" a las props, utilizando la descomposición de objetos, con las `{}`. Siempre lo digo, y siempre me pasa la misma mierda.

```js

    export default function DeseoList({parametros, callback}) {
```

2. Como ya sabemos, los estados no forman parte de nuestros componentes en react. Se definen dentro del motor de react, y lo que hacemos es conseguir una representación de ellos a través de las variables de acceso

```js
 const [estado, setEstado] = useState("");
....
console.log(estado); // para acceder al estado que está dentro de react
setEstado( nuevoEstado); //para establecer el valor del nuevo estado

```

Pero a la hora de establecer el nuevo estado, tenemos que tener en cuenta dos situaciones:
a. Defino un nuevo estado que no tiene nada que ver con el anterior. En ese caso, haremos una llamada a la función setEstado como explica arriba.
b. Defino el nuevo estado como una modificación al estado anterior. En este punto cuidado, porque el valor exacto del estado no es lo que nosotros tenemos en `estado`, si no lo que tiene el core de react (ambos se sincronizan, pero no tiene porque hacerse de forma sincrona). En este caso la llamada a `setEstado` será como sigue:

```js
setEstado( (estado_antiguo)=> {nuevo estado}); //le pasamos una función, que, sea cual sea el antiguo estado, pueda mutarlo hacia el nuevo estado
```

El ejemplo más claro está en el siguiente ejemplo. En este caso, le pasamos una función, que sea cual sea el conjunto de deseos anterior, le añade el nuevo deseo.

```js
setDeseos((prevDeseos) => [
  ...prevDeseos,
  { titulo: descDeseo, hecho: false, fecha: Date.now() },
]);
```

Hacerlo de esta forma (más simple) acarrea un error: si se ejecutan varios `setEstado` consecutivos, y no se actualiza el `estado` en el componente, nos saltamos un deseo.

```js
setDeseos([...deseos, { titulo: descDeseo, hecho: false, fecha: Date.now() }]);
```
