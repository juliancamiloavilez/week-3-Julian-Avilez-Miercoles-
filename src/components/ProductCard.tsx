type Producto = {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  stock: number;
};

type Props = {
  producto: Producto;
};

function ProductCard({ producto }: Props) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
        borderRadius: "8px",
        width: "250px"
      }}
    >
      <h3>{producto.nombre}</h3>
      <p><strong>Precio:</strong> ${producto.precio.toLocaleString()} COP</p>
      <p><strong>Categoría:</strong> {producto.categoria}</p>
      <p><strong>Stock:</strong> {producto.stock}</p>
      <button>Agregar al carrito</button>
    </div>
  );
}

export default ProductCard;