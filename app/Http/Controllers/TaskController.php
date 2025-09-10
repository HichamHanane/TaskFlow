<?php
namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{


    public function index(Request $request)
    {

        if (auth()->user()->hasRole('user')) {

            $user = auth()->user();

            $MyTasks = Task::select('tasks.*', 'creators.name as creator_name', 'assignees.name as assignee_name')
                ->join('users as creators', 'creators.id', '=', 'tasks.creator_id')
                ->leftJoin('users as assignees', 'assignees.id', '=', 'tasks.assigned_user_id')
                ->where('tasks.creator_id', $user->id)
                ->orWhere('tasks.assigned_user_id',$user->id)
                ->get();

            $users = User::select('id', 'name')->get();

            return Inertia::render('AllTasks/Tasks', [
                // 'users' => $users,
                'auth' => [
                    'user' => $user,
                    'roles' => $request->user()->roles->pluck('name')->toArray(),
                ],
                'tasks' => $MyTasks,
                'users' => $users
            ]);
        }
        abort(403, 'Unauthorized');
    }

    // public function index()
    // {
    //     $user = auth()->user();

    //     if ($user->hasRole('admin')) {
    //         $tasks = Task::with('assignedUsers')->get();
    //     } else {
    //         $tasks = $user->createdTasks()->with('assignedUsers')->get();
    //     }

    //     return response()->json($tasks);
    // }



    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            // 'user_ids' => 'array', // For admin assignment 
        ]);

        if (auth()->user()->hasRole('user')) {
            $task = Task::create([
                'title' => $request->title,
                'description' => $request->description,
                'creator_id' => auth()->id(),
            ]);

            // return response()->json([
            //     "message"=>"new task created successfully",
            //     // "new task"=>$task
            // ]);

            return response()->json([
                "message" => "new task created successfully",
                "new task" => $task
            ]);
        }

        abort(403, 'Unauthorized');
        // Admin can assign users
        // if (auth()->user()->hasRole('admin') && $request->user_ids) {
        //     $task->assignedUsers()->sync($request->user_ids);
        // } else {
        //     $task->assignedUsers()->sync([auth()->id()]);
        // }

        // return response()->json($task->load('assignedUsers'));
    }


    public function delete(Request $request, $id)
    {
        if (auth()->user()->hasRole('user')) {
            // return response()->json(['message' => 'Task deleted']);

            // $users = User::all();
            $task = Task::findOrFail($id);
            $task->delete();
            return response()->json([
                "message" => 'Task deleted successfully'
            ], 200);
            // return redirect()->route('tasks.index')->with('message', 'Task deleted successfully');
        }
        abort(403, 'Unauthorized');
        return response()->json([
            "message" => 'Unauthorized'
        ], 403);

    }

    public function editStatus(Request $request, $id)
    {
        $data = $request->all();
        if (auth()->user()->hasRole('user')) {
            $task = Task::where('id', $id)->update(['status' => $data['status']]);
            if ($task == 1) {
                return response()->json([
                    'message' => "status updated successfully",
                ]);
            }
            ;
            return response()->json([
                'message' => 'Can not update this task!'
            ], 401);

        }
        abort(403, 'Unauthorized');
        return response()->json([
            "message" => 'Unauthorized'
        ], 403);

    }

    public function edit(Request $request, $id)
    {

        if (auth()->user()->hasRole('user')) {

            // $task->update([
            //     'title' => $request->input('title'),
            //     'description' => $request->input('description'),
            // ]);

            $data = $request->all();

            $task = Task::where('id', $id)->update([
                'title' => $data['title'],
                'description' => $data['description'],
            ]);

            return response()->json([
                'message' => 'Task updated successfully!',
                'task' => $task
            ]);
        }

        abort(403, 'Unauthorized');
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);


    }

    public function edit_assigned_user(Request $request, $id)
    {
        // $users=User::select('id', 'name')->get();
        $data = $request->all();

        if (auth()->user()->hasRole('user')) {
            $task = Task::where('id', $id)->update([
                'assigned_user_id' => $data['assigned_user_id'],
                // 'description' => $data['description'],
            ]);
            return response()->json([
                'message' => 'Task updated successfully!',
                'task' => $task
            ]);
        }

        abort(403, 'Unauthorized');
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    public function assigneUsers(Request $request, $id)
    {
        $task = Task::find($id);
        // if(auth()->user()->hasRole('user')){
        //    $task->assignedUsers()->sync($request->user_ids); 
        // }
        return response()->json([
            'task' => $task
        ]);
    }

    // public function show(Task $task)
    // {
    //     $user = auth()->user();

    //     if ($user->hasRole('admin') || $task->creator_id == $user->id) {
    //         return response()->json($task->load('assignedUsers'));
    //     }

    //     abort(403, 'Unauthorized');
    // }

    // public function update(Request $request, Task $task)
    // {
    //     $user = auth()->user();

    //     if ($user->hasRole('admin') || $task->creator_id == $user->id) {
    //         $task->update($request->only('title', 'description'));

    //         // Admin can reassign users
    //         if ($user->hasRole('admin') && $request->user_ids) {
    //             $task->assignedUsers()->sync($request->user_ids);
    //         }

    //         return response()->json($task->load('assignedUsers'));
    //     }

    //     abort(403, 'Unauthorized');
    // }

    // public function destroy(Task $task)
    // {
    //     $user = auth()->user();

    //     if ($user->hasRole('admin') || $task->creator_id == $user->id) {
    //         $task->delete();
    //         return response()->json(['message' => 'Task deleted']);
    //     }

    //     abort(403, 'Unauthorized');
    // }
}