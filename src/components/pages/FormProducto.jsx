import { Loader2 } from 'lucide-react';
import styles from './GestionProducto.module.css';

const FormProducto = ({
  datosForm,
  modo,
  grabando,
  categorias,
  manejarCambio,
  manejarCambioImagen,
  manejarEnvio,
  cerrarModal,
}) => {
  return (
    <div className={styles.modalOverlay} onClick={cerrarModal}>
      <div className={styles.modalContenido} onClick={(evento) => evento.stopPropagation()}>

        <h3>{modo === 'edicion' ? 'Editar producto' : 'Agregar producto'}</h3>

        <form onSubmit={manejarEnvio} className={styles.form}>

          <div className={styles.grupo}>
            <label className={styles.label}>Nombre del producto</label>
            <input
              className={styles.input}
              type="text"
              name="nombre"
              value={datosForm.nombre}
              onChange={manejarCambio}
              required
            />
          </div>

          <div className={styles.grupo}>
            <label className={styles.label}>Descripción</label>
            <textarea
              className={styles.textarea}
              rows={4}
              name="descripcion"
              value={datosForm.descripcion}
              onChange={manejarCambio}
              required
            />
          </div>

          <div className={styles.grupo}>
            <label className={styles.label}>Categoría</label>
            <select
              className={styles.select}
              name="categoria"
              value={datosForm.categoria}
              onChange={manejarCambio}
              required
            >
              <option value="">Seleccioná una categoría</option>
              {categorias.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className={styles.fila}>
            <div className={styles.grupo}>
              <label className={styles.label}>Precio</label>
              <input
                className={styles.input}
                type="number"
                name="precio"
                min="0"
                value={datosForm.precio}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className={styles.grupo}>
              <label className={styles.label}>Stock</label>
              <input
                className={styles.input}
                type="number"
                name="stock"
                min="0"
                value={datosForm.stock}
                onChange={manejarCambio}
                required
              />
            </div>
          </div>

          <div className={styles.grupo}>
            {modo === 'edicion' && datosForm.imagen && (
              <div className={styles.previewActual}>
                <p className={styles.previewLabel}>Imagen actual:</p>
                <img src={datosForm.imagen} alt="Vista previa" className={styles.imagenPreview} />
              </div>
            )}

            <label className={styles.label}>
              {modo === 'edicion' ? 'Reemplazar imagen (opcional)' : 'Imagen del producto'}
            </label>
            <input
              className={styles.inputFile}
              type="file"
              accept="image/*"
              name="imagen"
              onChange={manejarCambioImagen}
            />
          </div>

          <div className={styles.modalBotones}>
            <button type="button" onClick={cerrarModal} className={styles.btnCancelar}>
              Cancelar
            </button>

            <button type="submit" className={styles.btnGuardar} disabled={grabando}>
              {grabando
                ? <><Loader2 className={styles.spinnerIcono} size={16} /> Guardando...</>
                : (modo === 'edicion' ? 'Actualizar producto' : 'Agregar producto')
              }
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default FormProducto;
