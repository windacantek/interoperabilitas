<?php
header('Content-Type: application/json');

// Data Vendor C (nested object)
$data = [
    [
        "id" => 501,
        "details" => [
            "name" => "Nasi Tempong",
            "category" => "Food"
        ],
        "pricing" => [
            "base_price" => 20000,
            "tax" => 2000
        ],
        "stock" => 50
    ]
];

// Mengubah array ke JSON
echo json_encode($data, JSON_PRETTY_PRINT);
