<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class OptionValue extends Model
{
    use HasFactory;

    protected $table = 'option_values';

    protected $fillable = [
        'option_id',
        'value',
        'price_addon',
    ];

    protected $casts = [
        'price_addon' => 'decimal:2',
    ];

    public function option(): BelongsTo
    {
        return $this->belongsTo(ProductOption::class, 'option_id');
    }

    public function orderItemOptions(): HasMany
    {
        return $this->hasMany(OrderItemOption::class, 'option_value_id');
    }
}
