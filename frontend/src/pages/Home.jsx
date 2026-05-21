import api from "../services/api";

function Home() {
  const data = JSON.parse(localStorage.getItem("user"));

  const user = data?.user;

  const hacerPedido = async (destino) => {
    if (!user) {
      alert("Debes iniciar sesión");
      return;
    }

    try {
      await api.post("/pedidos", {
        userEmail: user.email,
        destino,
      });

      alert("Pedido agregado");
    } catch (error) {
      console.log(error);
      alert("Error al crear pedido");
    }
  };

  return (
    <div className="cards-container">
      <div className="card">
        <img src="https://picsum.photos/400/200?1" />

        <h2>Bariloche</h2>

        <button onClick={() => hacerPedido("Bariloche")}>
          Reservar
        </button>
      </div>

      <div className="card">
        <img src="https://picsum.photos/400/200?2" />

        <h2>Cataratas</h2>

        <button onClick={() => hacerPedido("Cataratas")}>
          Reservar
        </button>
      </div>

      <div className="card">
        <img src="https://picsum.photos/400/200?3" />

        <h2>Mendoza</h2>

        <button onClick={() => hacerPedido("Mendoza")}>
          Reservar
        </button>
      </div>
    </div>
  );
}

export default Home;