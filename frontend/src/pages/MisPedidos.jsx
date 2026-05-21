import { useEffect, useState } from "react";
import axios from "axios";

function MisPedidos() {
  const [pedidos, setPedidos] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const obtenerPedidos = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/pedidos/${user.user.email}`
      );

      setPedidos(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const eliminarPedido = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/pedidos/${id}`);

      obtenerPedidos();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (user) {
      obtenerPedidos();
    }
  }, []);

  return (
    <div className="pedidos-container">
      <h1 className="pedidos-title">Mis Pedidos</h1>

      {pedidos.length === 0 ? (
        <h2>No hay pedidos</h2>
      ) : (
        pedidos.map((pedido) => (
          <div className="pedido-card" key={pedido._id}>
            <div>
              <h2>{pedido.destino}</h2>
            </div>

            <div className="pedido-buttons">
              <button
                className="btn-delete"
                onClick={() => eliminarPedido(pedido._id)}
              >
                Eliminar
              </button>

              <a
                href={`https://wa.me/542616136651?text=Hola%20quiero%20consultar%20por%20el%20viaje%20a%20${pedido.destino}`}
                target="_blank"
              >
                <button className="btn-whatsapp">
                  WhatsApp
                </button>
              </a>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MisPedidos;