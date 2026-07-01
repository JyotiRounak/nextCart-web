'use client';
import {useState, useId} from "react";
import { registerAuth, login } from "@/src/service/auth";
import { useRouter } from "next/navigation";
import { useForm } from 'react-hook-form';
type TabType = 'login' | 'register';
type FormValues = {
  name?: string;
  email: string;
  password: string;
};
export default function Loginpage(){
    // Track active form tab
  const [activeTab, setActiveTab] = useState<TabType>('login');
  const router = useRouter();
    const nameId = useId();
  const emailId = useId();
  const passwordId = useId();
  console.log(nameId, emailId, passwordId)
    const  { handleSubmit, register, formState: {errors}} = useForm<FormValues>();
    const onSubmit = async(data: FormValues): Promise<void>=>{
          if(activeTab === "login"){
           await login({
  email: data.email,
  password: data.password
});
console.log("handleSubmit", data)
router.push("/")

          }
          else{
           await registerAuth(data);
          }
    }
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border border-gray-100">
        
        {/* Tab Switcher */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            type="button"
            className={`w-1/2 pb-3 text-center text-sm font-medium border-b-2 transition-colors duration-200 ${
              activeTab === 'login'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
            onClick={() => setActiveTab('login')}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`w-1/2 pb-3 text-center text-sm font-medium border-b-2 transition-colors duration-200 ${
              activeTab === 'register'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
        </div>

        {/* Dynamic Title */}
        <h2 className="text-center text-2xl font-bold tracking-tight text-gray-900 mb-6">
          {activeTab === 'login' ? 'Welcome Back' : 'Create an Account'}
        </h2>

        {/* Form Container */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Register-only Field: Name */}
          {activeTab === 'register' && (
            <div>
              <label htmlFor={nameId} className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                id={nameId}
                {...register("name")}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                placeholder="John Doe"
              />
              {errors.name && <p>{errors.name.message}</p>}
            </div>
          )}

          {/* Shared Field: Email */}
          <div>
            <label htmlFor={emailId} className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id={emailId}
                {...register("email")}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
              placeholder="you@example.com"
            />
            {errors.email && <p>{errors.email.message}</p>}
          </div>

          {/* Shared Field: Password */}
          <div>
            <label htmlFor={passwordId} className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id={passwordId}
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Minimum 6 characters"
            }
          })}

              className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
              placeholder="••••••••"
            />
            {errors.password && <p>{errors.password.message}</p>}
          </div>

          {/* Login-only View: Options */}
          {activeTab === 'login' && (
            <div className="flex items-center justify-between pt-1">
              
              <div className="text-sm">
                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                  Forgot password?
                </a>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex justify-center rounded-md bg-indigo-600 py-2 px-4 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-150"
            >
              {activeTab === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          </div>

        </form>
      </div>
    </div>

    )
}
