<?php

namespace App\Filament\Resources\Portfolios\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class PortfolioForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required(),
                TextInput::make('description'),
                \Filament\Forms\Components\FileUpload::make('photo')
                    ->image()
                    ->required(),
                TextInput::make('youtube_link'),
            ]);
    }
}
