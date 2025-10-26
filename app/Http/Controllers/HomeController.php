<?php

namespace App\Http\Controllers;

use App\Models\Portfolio;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the home page with portfolio data.
     *
     * @return \Inertia\Response
     */
    public function index()
    {
        $portfolios = Portfolio::all()->map(function ($portfolio) {
            // Если есть фото, создаем временную публичную ссылку
            $portfolio->photo_url = $portfolio->photo 
                ? route('portfolio.image', ['filename' => $portfolio->photo])
                : null;
            return $portfolio;
        });
        
        return Inertia::render('Home', [
            'portfolios' => $portfolios
        ]);
    }
}
