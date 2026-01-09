<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Attachment extends Model
{
    use HasFactory;

    protected $fillable = ['idea_id', 'file_path', 'original_name', 'mime_type', 'size'];

    public function idea()
    {
        return $this->belongsTo(Idea::class);
    }
}
