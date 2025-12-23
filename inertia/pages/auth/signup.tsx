import { Head } from '@inertiajs/react'

import AuthLayout from '~/components/auth/layout'
import SignupForm from '~/components/auth/signup-form'

export default function SignupPage() {
  return (
    <>
      <Head title="Signup" />
      <AuthLayout>
        <div className="mx-auto space-y-4 sm:w-sm">
          <div className="w-full max-w-md rounded-xl border bg-background shadow-sm">
            <div className="flex flex-col items-center justify-center gap-6 rounded-t-xl border-b bg-card/60 py-12">
              <div className="flex flex-col space-y-1">
                <h1 className="font-bold text-2xl tracking-wide">Create an Account!</h1>
                <p className="text-base text-muted-foreground">Enter your details</p>
              </div>
            </div>
            <SignupForm />
          </div>
          <p className="mt-8 text-muted-foreground text-sm">
            By clicking continue, you agree to our{' '}
            <a className="underline underline-offset-4 hover:text-primary" href="/terms">
              Terms of Service
            </a>{' '}
            and{' '}
            <a className="underline underline-offset-4 hover:text-primary" href="/privacy">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </AuthLayout>
    </>
  )
}
