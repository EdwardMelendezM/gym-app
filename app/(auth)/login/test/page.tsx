"use client"

import {useEffect} from "react";
import {signUp} from "@/lib/sign-up";

export default function LoginTestPage() {

  useEffect(()=>{
    const signUpTest = async () => {
      await signUp(
        "admin@gmail.com",
        "password",
        "Administrador"
      )
    }
    signUpTest();
  }, [])

  return (
    <>
      Agregado correctamente
    </>
  )
}
