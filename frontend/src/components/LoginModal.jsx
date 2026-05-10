import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ModalShell } from "@/components/ui/modal-shell"
import { useNavigate } from "react-router-dom"

const LoginModal = ({ onClose, onSignupClick }) => {
  const navigate = useNavigate()

  const handleLogin = () => {
    onClose?.()
    navigate("/disciplines")
  }

  return (
    <ModalShell title="Entrar na conta" subtitle="Use seu e-mail e senha para acessar" onClose={onClose}>
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleLogin() }}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-foreground">E-mail</label>
          <Input
            type="email"
            id="email"
            name="email"
            placeholder="ana@gmail.com"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium text-foreground">Senha</label>
          <Input
            type="password"
            id="password"
            name="password"
            placeholder="••••••••••"
            required
          />
        </div>

        <Button type="submit" className="w-full mt-2" variant="yellow-primary">
          Entrar
        </Button>

        {onSignupClick && (
          <p className="text-center text-sm text-muted-foreground pt-1">
            Não tem uma conta?{' '}
            <button type="button" onClick={onSignupClick} className="cursor-pointer text-yellow-600 font-semibold hover:underline">
              Cadastre-se
            </button>
          </p>
        )}
      </form>
    </ModalShell>
  )
}

export default LoginModal
