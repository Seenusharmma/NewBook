import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f] p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6366f1]/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8b5cf6]/10 rounded-full blur-[128px]" />
      </div>
      <div className="relative z-10">
        <SignIn 
          appearance={{
            elements: {
              rootBox: 'mx-auto',
              card: 'bg-[#1a1a24] border border-[rgba(255,255,255,0.08)] shadow-2xl',
              headerTitle: 'text-[#f5f5f7]',
              headerSubtitle: 'text-[#a1a1aa]',
              socialButtonsBlockButton: 'bg-[#12121a] border border-[rgba(255,255,255,0.08)] text-[#f5f5f7] hover:bg-[#1a1a24]',
              formFieldLabel: 'text-[#a1a1aa]',
              formFieldInput: 'bg-[#12121a] border border-[rgba(255,255,255,0.08)] text-[#f5f5f7]',
              formButtonPrimary: 'gradient-bg text-white',
              footerActionLink: 'text-[#6366f1] hover:text-[#8b5cf6]',
            }
          }}
        />
      </div>
    </div>
  )
}
