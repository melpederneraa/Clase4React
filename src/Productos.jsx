import { useEffect, useState } from "react";
import { PacmanLoader } from "react-spinners";

const Productos = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState({
    errorStatus: 0,
    errorMessage: "",
  });
  const [showAlert, setshowAlert] = useState({
    show: false,
    textAlert: "",
  });

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      const getUsuarios = fetch("https://jsonplaceholder.typicode.com/users");
      getUsuarios
        .then((res) => res.json())
        .then((res) => setUsuarios(res))
        .catch(() =>
          setError({
            errorStatus: 400,
            errorMessage: "pusiste mal el id",
          })
        )
        .finally(() => {
          setIsLoading(false);
        });
    }, 2000);
  }, []);

  let styleBtn = {
    padding: "10px 20px",
    border: "none",
    backgroundColor: "peru",
  };

  const crear = () => {
    let usuario = { name: "Mel", email: "melpedernera4@gmail.com" };

    fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      body: JSON.stringify(usuario),
    })
      .then((res) => res.json())
      .then((res) => {
        console.log(res);
        setshowAlert({
          show: true,
          textAlert: "Usuario creado con exito",
        });
      })
      .catch((error) => console.log(error));
  };

  const editar = () => {
    let newUser = { name: "pepe", email: "pepe@gmail.com" };
    let userId = 3;
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      method: "PUT",
      body: JSON.stringify(newUser),
    });
  };

  const eliminar = () => {
    let userId = 2;
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      method: "DELETE",
    });
  };

  if (showAlert.show) {
    alert(showAlert.textAlert);
    setshowAlert({ show: false, textAlert: "" });
  }

  return (
    <div>
      <button style={styleBtn} onClick={crear}>
        Crear nuevo Usuario
      </button>

      {isLoading ? (
        <PacmanLoader color="pink" size={30} />
      ) : (
        usuarios.map((usuario) => {
          return (
            <div
              key={usuario.id}
              style={{ border: "1px solid green", marginBottom: "10px" }}
            >
              <h2>{usuario.name}</h2>
              <h2>{usuario.email}</h2>
              <button
                style={{ ...styleBtn, marginRight: "12px" }}
                onClick={editar}
              >
                editar
              </button>
              <button style={styleBtn} onClick={eliminar}>
                eliminar
              </button>
            </div>
          );
        })
      )}
      {!isLoading && error.errorMessage && <h1>{error.errorMessage}</h1>}
    </div>
  );
};

export default Productos;
