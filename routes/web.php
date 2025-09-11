<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\UsersController;
use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function (Request $request) {
    $user = $request->user();
    $stats = [
        'created' => 0,
        'assigned' => 0,
        'todo' => 0,
        'doing' => 0,
        'done' => 0,
    ];

    if ($user->hasRole('user')) {
        $createdCount = Task::where('creator_id', $user->id)->count();
        $assignedCount = Task::where('assigned_user_id', $user->id)->count();
        $userTasks = Task::where('creator_id', $user->id)->orWhere('assigned_user_id', $user->id)->get();

        $stats['created'] = $createdCount;
        $stats['assigned'] = $assignedCount;
        $stats['todo'] = $userTasks->where('status', 'to do')->count();
        $stats['doing'] = $userTasks->where('status', 'doing')->count();
        $stats['done'] = $userTasks->where('status', 'done')->count();
    } 
    elseif ($user->hasRole('admin')) {
        $stats['users'] = User::count();
        $stats['tasks'] = Task::count();
        $stats['todo'] = Task::where('status', 'to do')->count();
        $stats['doing'] = Task::where('status', 'doing')->count();
        $stats['done'] = Task::where('status', 'done')->count();

        $latestTasks = Task::select('tasks.*', 'creators.name as creator_name', 'assignees.name as assignee_name')
            ->join('users as creators', 'creators.id', '=', 'tasks.creator_id')
            ->leftJoin('users as assignees', 'assignees.id', '=', 'tasks.assigned_user_id')
            ->latest()->take(5)->get();
        return Inertia::render('Dashboard', [
            'auth' => [
                'user' => $request->user(),
                'roles' => $request->user()->roles->pluck('name')->toArray(),
            ],
            'stats' => $stats,
            'latestTasks' => $latestTasks
        ]);
    }

    return Inertia::render('Dashboard', [
        'auth' => [
            'user' => $request->user(),
            'roles' => $request->user()->roles->pluck('name')->toArray(),
        ],
        // 'auth' => ['user' => $user, 'roles' => $user->roles->pluck('name')->toArray()],
        'stats' => $stats,
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/all-tasks', function (Request $request) {
    $user = $request->user();

    if ($user->hasRole('admin')) {
        $tasks = Task::select('tasks.*', 'creators.name as creator_name', 'assignees.name as assignee_name')
            ->join('users as creators', 'creators.id', '=', 'tasks.creator_id')
            ->leftJoin('users as assignees', 'assignees.id', '=', 'tasks.assigned_user_id')
            ->get();

        return Inertia::render('Admin/AllTasks', [
            'auth' => [
                'user' => $request->user(),
                'roles' => $request->user()->roles->pluck('name')->toArray(),
            ],
            'tasks' => $tasks
        ]);
    }

    abort(403, 'Unauthorized');

})->middleware(['auth', 'verified'])->name('all-tasks');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Route::middleware(['auth'])->group(function () {
//     Route::resource('tasks', TaskController::class);
// });


Route::get('/tasks', [TaskController::class, 'index'])->middleware('auth')->name('tasks');



Route::get('/add-task', function (Request $request) {
    $users = User::all();
    return Inertia::render('AddTask', [
        'auth' => [
            'user' => $request->user(),
            'roles' => $request->user()->roles->pluck('name')->toArray(),
        ],
        'users' => $users
    ]);
})->name('add-task');

Route::middleware('auth')->group(function () {
    Route::get('/users', [UsersController::class, 'index'])->name('users.index');
    Route::delete('/users/{id}', [UsersController::class, 'delete'])->name('users.delete');
    Route::post('/add-user', [UsersController::class, 'store'])->name('users.store');

    // Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware('auth')->group(function () {
    Route::get('/tasks', [TaskController::class, 'index'])->name('tasks.index');
    // Route::delete('/users/{id}', [UsersController::class, 'delete'])->name('users.delete');
    Route::post('/add-task', [TaskController::class, 'store'])->name('tasks.store');

    Route::delete('/tasks/{id}', [TaskController::class, 'delete'])->name('tasks.delete');
    Route::put('/update-status/{id}', [TaskController::class, 'editStatus'])->name('tasks.update_status');
    Route::put('/tasks/{id}', [TaskController::class, 'edit'])->name('tasks.edit');
    Route::post('/edit-assigned_user/{id}', [TaskController::class, 'edit_assigned_user'])->name('tasks.edit_assigned_user');

});



// Route::get('/tasks', [ProfileController::class, 'test'])->name('tasks');
// Route::get('/users', [UsersController::class, 'index'])->name('users');

require __DIR__ . '/auth.php';
