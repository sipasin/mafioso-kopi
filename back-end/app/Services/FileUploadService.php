<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use InvalidArgumentException;

class FileUploadService
{
    protected array $allowedMimeTypes = [
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/gif',
    ];

    protected int $maxSizeBytes = 5 * 1024 * 1024; // 5 MB

    public function upload(UploadedFile $file, string $directory = 'uploads'): string
    {
        if (!$file->isValid()) {
            throw new InvalidArgumentException('Uploaded file is invalid or corrupted.');
        }

        if (!in_array($file->getMimeType(), $this->allowedMimeTypes, true)) {
            throw new InvalidArgumentException('Disallowed file type. Allowed MIME types: ' . implode(', ', $this->allowedMimeTypes));
        }

        if ($file->getSize() > $this->maxSizeBytes) {
            throw new InvalidArgumentException('File size exceeds the maximum limit of 5MB.');
        }

        $extension = strtolower($file->getClientOriginalExtension());
        $safeExtension = in_array($extension, ['jpg', 'jpeg', 'png', 'webp', 'gif'], true) ? $extension : 'bin';

        // Generate clean random UUID filename to prevent Path Traversal & RCE
        $filename = Str::uuid()->toString() . '.' . $safeExtension;

        return $file->storeAs($directory, $filename, 'public');
    }
}
