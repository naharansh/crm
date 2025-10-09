export const Login = () => {
    return (
        <>
            <div className="flex justify-center items-center min-h-screen bg-gray-200">
                <div className="card bg-base-100 w-96 shadow-sm rounded-full">
                    <div className="card-body">
                        <h1 className="text-center text-3xl font-semibold">Login</h1>
                        <form>
                            <div class="mb-3">
                                <label for="exampleInputEmail1" class="form-label text-xl">Email address</label>
                                <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email" />

                            </div>
                            <div class="mb-3">
                                <label for="exampleInputPassword1" class="form-label text-xl">Password</label>
                                <input type="password" class="form-control" id="exampleInputPassword1" placeholder="Password" />
                            </div>
                            
                            <button type="submit" class="btn btn-primary btn-block ">Submit</button>

                        </form>

                    </div>
                </div>
            </div>
        </>
    )
}