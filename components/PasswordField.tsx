"use client"

import { useState } from "react"
import { IconEye, IconEyeOff } from "./Icon"

interface PasswordFieldProps{
  value: string
  label: string
  onChange: (value: string) => void
  required?: boolean
  placeHolder?: string

}

export default function PasswordField({ label, onChange, value, placeHolder, required }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (

    <label className="flex flex-col">
      {label}
      <div className="relative">
        <input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        required={required}
        placeholder={placeHolder}
        type={visible? "text": "password"}
        className="w-full bg-white border-gray-100 border-2 px-2 py-1 rounded-md"
        />
        <button onClick={() => setVisible(!visible)} type="button" className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-500 hover:text-black  ">{visible?(<IconEye className="w-5 h-5"/>):(<IconEyeOff className="w-5 h-5"/>)}</button>
</div>


  </label>
)
}
