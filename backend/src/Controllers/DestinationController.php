<?php

namespace App\Controllers;

use App\Models\Destination;
use App\Core\Response;
use App\Middleware\AuthMiddleware;

class DestinationController
{
    private Destination $model;

    public function __construct()
    {
        $this->model = new Destination();
    }

    public function getAll(): void
    {
        $destinations = $this->model->getAll();
        Response::success($destinations);
    }

    public function getAllForAdmin(): void
    {
        AuthMiddleware::handle();
        $destinations = $this->model->getAllIncludingInactive();
        Response::success($destinations);
    }

    public function getById(string $id): void
    {
        $destination = $this->model->getById((int) $id);
        
        if (!$destination) {
            Response::error('Destinacioni nuk u gjet', 404);
        }

        Response::success($destination);
    }

    public function create(): void
    {
        AuthMiddleware::handle();

        $data = $this->getFormData();
        
        // Validate required fields
        $required = ['name', 'country', 'flag'];
        foreach ($required as $field) {
            if (empty($data[$field])) {
                Response::error("Field '$field' is required", 422);
            }
        }

        // Handle image upload
        if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
            $data['image_url'] = $this->handleImageUpload($_FILES['image']);
        } else {
            Response::error('Image is required', 422);
        }

        $id = $this->model->create($data);
        $destination = $this->model->getById($id);

        Response::success($destination, 'Destinacioni u krijua me sukses', 201);
    }

    public function update(string $id): void
    {
        AuthMiddleware::handle();

        $destination = $this->model->getById((int) $id);
        if (!$destination) {
            Response::error('Destinacioni nuk u gjet', 404);
        }

        $data = $this->getFormData();

        // Handle image upload if provided
        if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
            $data['image_url'] = $this->handleImageUpload($_FILES['image']);
        }

        $this->model->update((int) $id, $data);
        $updatedDestination = $this->model->getById((int) $id);

        Response::success($updatedDestination, 'Destinacioni u përditësua me sukses');
    }

    public function delete(string $id): void
    {
        AuthMiddleware::handle();

        $destination = $this->model->getById((int) $id);
        if (!$destination) {
            Response::error('Destinacioni nuk u gjet', 404);
        }

        $this->model->delete((int) $id);
        Response::success(null, 'Destinacioni u fshi me sukses');
    }

    private function getFormData(): array
    {
        $data = [];
        
        // Handle both JSON and form-data
        if ($_SERVER['CONTENT_TYPE'] && strpos($_SERVER['CONTENT_TYPE'], 'application/json') !== false) {
            $data = json_decode(file_get_contents('php://input'), true) ?? [];
        } else {
            $data = $_POST;
        }

        // Convert string booleans to actual booleans
        if (isset($data['is_featured'])) {
            $data['is_featured'] = filter_var($data['is_featured'], FILTER_VALIDATE_BOOLEAN);
        }
        if (isset($data['is_active'])) {
            $data['is_active'] = filter_var($data['is_active'], FILTER_VALIDATE_BOOLEAN);
        }

        return $data;
    }

    private function handleImageUpload(array $file): string
    {
        $config = require __DIR__ . '/../Config/config.php';
        
        // Validate file type
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mimeType = finfo_file($finfo, $file['tmp_name']);
        finfo_close($finfo);

        if (!in_array($mimeType, $config['upload']['allowed_types'])) {
            Response::error('Lloji i skedarit nuk lejohet. Vetëm JPEG, PNG, dhe WebP.', 422);
        }

        // Validate file size
        if ($file['size'] > $config['upload']['max_size']) {
            Response::error('Skedari është shumë i madh. Maksimumi 5MB.', 422);
        }

        // Generate unique filename
        $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
        $filename = uniqid() . '_' . time() . '.' . $extension;
        $uploadPath = $config['upload']['upload_dir'] . $filename;

        // Move uploaded file
        if (!move_uploaded_file($file['tmp_name'], $uploadPath)) {
            Response::error('Gabim në ngarkimin e skedarit', 500);
        }

        return '/uploads/' . $filename;
    }
}
