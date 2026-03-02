import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

type Producto = {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  stock: number;
};

function App() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const obtenerProductos = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Error en la respuesta");
        }

        const data = await response.json();

        const productosAgricolas: Producto[] = data.slice(0, 8).map((item: any) => ({
          id: item.id,
          nombre: `Producto Agrícola ${item.id}`,
          precio: item.price * 4000,
          categoria: "Insumos agrícolas",
          stock: Math.floor(Math.random() * 50) + 1
        }));

        setProductos(productosAgricolas);
      } catch (err: any) {
        if (err.name !== "AbortError") {
          setError("No se pudieron cargar los productos");
        }
      } finally {
        setLoading(false);
      }
    };

    obtenerProductos();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) return <p>Cargando productos agrícolas...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>
        🌾 AgroMarket - Marketplace Agrícola
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center"
        }}
      >
        {productos.map((producto) => (
          <ProductCard key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  );
}

export default App;