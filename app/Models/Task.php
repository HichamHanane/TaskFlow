<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    use HasFactory;
    public $timestamps = true;
    protected $fillable = ['title', 'description', 'creator_id','status'];

    public function creator()
    {
        return $this->belongsTo(User::class, 'creator_id');
    }

    public function assignedUsers()
    {
        return $this->belongsToMany(User::class, 'task_user');
    }
}