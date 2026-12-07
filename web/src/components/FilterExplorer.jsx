import { useEffect, useState } from "react";

export default function FilterExplorer() {
  const [Viewer, setViewer] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let mounted = true;
    import("./FilterViewer3D").then(
      ({ default: component }) => { if (mounted) setViewer(() => component); },
      () => { if (mounted) setFailed(true); }
    );
    return () => { mounted = false; };
  }, [attempt]);

  if (Viewer) return <Viewer />;
  if (failed) {
    return (
      <div>
        <p role="status">No se pudo cargar el visor del filtro.</p>
        <button type="button" className="btn btn-secondary" onClick={() => {
          setFailed(false);
          setAttempt(attempt + 1);
        }}>
          Reintentar la carga
        </button>
      </div>
    );
  }
  return <p role="status">Cargando el visor del filtro…</p>;
}
