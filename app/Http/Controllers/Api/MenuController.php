<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class MenuController extends Controller
{
    /** @var list<string> */
    private const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif'];

    /**
     * Return drink and food sections built from files in public/images/menu/{drinks|foods}/.
     */
    public function index(Request $request): JsonResponse
    {
        $sections = [];

        $drinkItems = $this->itemsFromDirectory($request, public_path('images/menu/drinks'), 'drinks');
        if ($drinkItems !== []) {
            $sections[] = [
                'id' => 'drinks',
                'category' => 'drinks',
                'title' => 'Drinks',
                'items' => $drinkItems,
            ];
        }

        $foodItems = $this->itemsFromDirectory($request, public_path('images/menu/foods'), 'foods');
        if ($foodItems !== []) {
            $sections[] = [
                'id' => 'food',
                'category' => 'food',
                'title' => 'Food',
                'items' => $foodItems,
            ];
        }

        return response()->json(['sections' => $sections]);
    }

    /**
     * @return list<array{id: string, name: string, description: string, price: float|null, image: string}>
     */
    private function itemsFromDirectory(Request $request, string $directory, string $folder): array
    {
        if (! File::isDirectory($directory)) {
            return [];
        }

        /** @var array<string, array{price?: float|int, description?: string}> $catalog */
        $catalog = config('menu_products', []);
        $items = [];

        foreach (File::files($directory) as $file) {
            $filename = $file->getFilename();
            if ($filename === '' || $filename[0] === '.') {
                continue;
            }

            $ext = strtolower($file->getExtension());
            if (! in_array($ext, self::IMAGE_EXTENSIONS, true)) {
                continue;
            }

            $slug = $file->getFilenameWithoutExtension();
            $name = Str::title(str_replace(['-', '_'], ' ', $slug));
            $meta = $catalog[$slug] ?? [];
            $price = $meta['price'] ?? null;
            $price = is_numeric($price) ? (float) $price : null;
            $description = isset($meta['description']) ? (string) $meta['description'] : '';

            $items[] = [
                'id' => $slug,
                'name' => $name,
                'description' => $description,
                'price' => $price,
                'image' => $this->publicImageUrl($request, "images/menu/{$folder}/{$filename}"),
            ];
        }

        usort($items, static fn (array $a, array $b): int => strcmp($a['id'], $b['id']));

        return $items;
    }

    private function publicImageUrl(Request $request, string $relativePath): string
    {
        $relativePath = ltrim($relativePath, '/');
        $base = rtrim($request->root(), '/');

        return "{$base}/{$relativePath}";
    }
}