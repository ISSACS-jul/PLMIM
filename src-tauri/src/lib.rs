use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use tauri::Manager;

/// Contratos compartidos Rust <-> TypeScript.
/// Coinciden exactamente en nombre y tipo (camelCase) con src/types/planeacion.ts.

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct DatosSol {
    pub titulo_clase: String,
    pub institucion: String,
    pub area: String,
    pub grado: String,
    pub duracion_minutos: u32,
    pub fenomeno_detonante: String,
    pub meta_comprension: String,
    pub conexion_crese: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SateliteCurricular {
    pub ebc: String,
    pub dba: String,
    pub competencia_icfes: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SateliteSiee {
    pub producto_tangible: String,
    pub instrumento_valoracion: String,
    pub criterio_saber: String,
    pub criterio_hacer: String,
    pub criterio_ser: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SateliteDua {
    pub representacion: String,
    pub expresion: String,
    pub ajuste_piar: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct OrbitaEstructural {
    pub curricular: SateliteCurricular,
    pub siee: SateliteSiee,
    pub dua: SateliteDua,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PlanetaMomento {
    pub id: String,
    pub nombre: String,
    pub tipo: String,
    pub minutos: u32,
    pub actividad_docente: String,
    pub actividad_estudiante: String,
    pub recursos: String,
    pub es_cierre_transferencia: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AsteroidesContingencia {
    pub plan_b_conceptual: String,
    pub plan_b_logistico: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PlaneacionOrbital {
    pub id: String,
    pub version: String,
    pub actualizada_en: String,
    pub sol: DatosSol,
    pub orbita_estructural: OrbitaEstructural,
    pub planetas: Vec<PlanetaMomento>,
    pub contingencia: AsteroidesContingencia,
}

fn ruta_archivo_planeacion(app: &tauri::AppHandle, id: &str) -> Result<PathBuf, String> {
    let dir_datos = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("No se pudo obtener el directorio de datos: {e}"))?;
    fs::create_dir_all(&dir_datos)
        .map_err(|e| format!("No se pudo crear el directorio de datos: {e}"))?;
    let nombre_seguro: String = id
        .chars()
        .filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_')
        .collect();
    let nombre = if nombre_seguro.is_empty() {
        "planeacion".to_string()
    } else {
        nombre_seguro
    };
    Ok(dir_datos.join(format!("{nombre}.json")))
}

#[tauri::command]
fn guardar_planeacion_local(
    app: tauri::AppHandle,
    planeacion: PlaneacionOrbital,
) -> Result<String, String> {
    let ruta = ruta_archivo_planeacion(&app, &planeacion.id)?;
    let contenido = serde_json::to_string_pretty(&planeacion)
        .map_err(|e| format!("No se pudo serializar la planeación: {e}"))?;
    fs::write(&ruta, contenido)
        .map_err(|e| format!("No se pudo guardar el archivo local: {e}"))?;
    Ok(ruta.to_string_lossy().to_string())
}

#[tauri::command]
fn cargar_planeacion_local(
    app: tauri::AppHandle,
    id: String,
) -> Result<PlaneacionOrbital, String> {
    let ruta = ruta_archivo_planeacion(&app, &id)?;
    let contenido = fs::read_to_string(&ruta)
        .map_err(|e| format!("No se pudo leer la planeación local: {e}"))?;
    serde_json::from_str(&contenido)
        .map_err(|e| format!("El archivo local no tiene un formato válido: {e}"))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            guardar_planeacion_local,
            cargar_planeacion_local
        ])
        .run(tauri::generate_context!())
        .expect("Error al iniciar la aplicación PLMIM con Tauri");
}
