"use client"

import { SignupForm } from "./components/SignupForm"

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6 md:p-10">
      <div className="w-full max-w-md">
        <SignupForm />
      </div>
    </div>
  )
}
