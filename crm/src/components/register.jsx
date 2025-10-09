export const Register = () => {
    return (
        <>
            <div className="flex justify-center  min-h-full bg-gray-200">
                <div className="w-3/4 px-[20px] my-5">
                    <div className="bg-white shadow-md rounded-lg">
                        <div className=" px-6 py-4 flex items-center justify-center">
                            <h4 class="text-lg font-semibold">User_Registration</h4>
                        </div>
                        <div className="p-6">
                            <form className="space-y-4 space-x-4">
                                <div class="flex items-center">
                                    <label for="horizontalInput1" class="w-1/4 text-sm font-medium text-gray-700">Name</label>
                                    <div class="w-3/4">
                                        <input
                                            type="text"
                                            id="horizontalInput1"
                                            placeholder="Enter Name"
                                            class="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <label htmlFor="" className="w-1/4 text-sm font-medium  text-gray-700">Email</label>
                                    <div className="w-3/4">
                                        <input type="text" placeholder="Enter the Email" className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <label htmlFor="" className="w-1/4 text-sm font-medium  text-gray-700">Password</label>
                                    <div className="w-3/4">
                                        <input type="password" placeholder="Enter the Password" className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                    </div>
                                </div>
                                <button className="btn btn-block btn-primary my-[30px]">Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
