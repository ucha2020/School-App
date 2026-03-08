import LoginForm from "@/app/ui/loginForm";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <main>
      <div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
