<?php
header("Content-Type: application/json");

$archivo = "libros.json";

// Crear archivo si no existe
if (!file_exists($archivo)) {
    file_put_contents($archivo, json_encode([]));
}

/* =========================
   GET - Consultar libros
========================= */
if ($_SERVER["REQUEST_METHOD"] === "GET") {

    http_response_code(200);

    $datos = json_decode(file_get_contents($archivo), true);
    echo json_encode($datos);
    exit;
}

/* =========================
   POST - Agregar libro
========================= */
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $input = json_decode(file_get_contents("php://input"), true);

    if (!isset($input["titulo"]) || !isset($input["autor"])) {
        http_response_code(400);
        echo json_encode(["mensaje" => "Faltan datos"]);
        exit;
    }

    $titulo = trim($input["titulo"]);
    $autor  = trim($input["autor"]);

    if ($titulo === "" || $autor === "") {
        http_response_code(400);
        echo json_encode(["mensaje" => "Campos vacíos"]);
        exit;
    }

    $datos = json_decode(file_get_contents($archivo), true);

    $nuevo = [
        "id" => count($datos) + 1,
        "titulo" => $titulo,
        "autor" => $autor
    ];

    $datos[] = $nuevo;

    file_put_contents($archivo, json_encode($datos, JSON_PRETTY_PRINT));

    http_response_code(201);
    echo json_encode(["mensaje" => "Libro agregado"]);
    exit;
}

/* =========================
   DELETE - Eliminar libro
========================= */
if ($_SERVER["REQUEST_METHOD"] === "DELETE") {

    $input = json_decode(file_get_contents("php://input"), true);

    if (!isset($input["id"])) {
        http_response_code(400);
        echo json_encode(["mensaje" => "ID requerido"]);
        exit;
    }

    $id = $input["id"];
    $datos = json_decode(file_get_contents($archivo), true);

    $datos = array_values(array_filter($datos, function($item) use ($id) {
        return $item["id"] != $id;
    }));

    file_put_contents($archivo, json_encode($datos, JSON_PRETTY_PRINT));

    http_response_code(200);
    echo json_encode(["mensaje" => "Libro eliminado"]);
    exit;
}
?>