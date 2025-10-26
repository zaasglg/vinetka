<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Storage;

class ImageController extends Controller
{
    public function image($filename)
    {
        // Проверяем, существует ли файл
        if (!Storage::disk('local')->exists($filename)) {
            abort(404);
        }

        // Получаем содержимое файла
        $file = Storage::disk('local')->get($filename);
        
        // Определяем MIME тип по расширению файла
        $extension = pathinfo($filename, PATHINFO_EXTENSION);
        $mimeType = match(strtolower($extension)) {
            'webp' => 'image/webp',
            'jpg', 'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
            'svg' => 'image/svg+xml',
            default => 'application/octet-stream'
        };
        
        // Возвращаем файл с правильными заголовками
        return response($file, 200)
            ->header('Content-Type', $mimeType)
            ->header('Cache-Control', 'public, max-age=31536000'); // Кэш на год
    }
}
