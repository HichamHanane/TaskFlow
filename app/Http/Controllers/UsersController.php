<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class UsersController extends Controller
{
    //
    function index(Request $request)
    {
        if (auth()->user()->hasRole('admin')) {
            $users = User::all();
            return Inertia::render('Users/AllUsers', [
                'users' => $users,
                'auth' => [
                    'user' => $request->user(),
                    'roles' => $request->user()->roles->pluck('name')->toArray(),
                ],
            ]);
        }
        abort(403, 'Unauthorized');
    }

    function delete(Request $request, $id)
    {
        if (auth()->user()->hasRole('admin')) {
            // $users = User::all();
            $user = User::findOrFail($id);
            $user->delete();
            return redirect()->route('users.index')->with('message', 'User deleted successfully');
        }
    }

    function store(Request $req)
    {
        // print_r('hello');

        // if (auth()->user()->hasRole('admin')) {
        //     // $data = $req->all();
        //     User::create([
        //         "name" => $req->input('name'),
        //         "email" => $req->input('email'),
        //         "password" => $req->input('password')
        //     ]);
        //     $users = User::all();

        //     return Inertia::render('Users/AllUsers', [
        //         'users' => $users,
        //         'auth' => [
        //             'user' => $req->user(),
        //             'roles' => $req->user()->roles->pluck('name')->toArray(),
        //         ],
        //     ]);
        // }
        // abort(403, 'Unauthorized');

        // dd($req->all());
        if (auth()->user()->hasRole('admin')) {

            $data = $req->all();
            $newuser = User::create([
                "name" => $req->input('name'),
                "email" => $req->input('email'),
                "password" => $req->input('password')
            ]);

            $newuser->addRole('user');
            return response()->json([
                'user' => $newuser,
                "message" => 'new user created succssefully'
            ]);
        }



        // $user = auth()->user();
        // return response()->json([
        //     "message" => $user
        // ]);



    }
}
