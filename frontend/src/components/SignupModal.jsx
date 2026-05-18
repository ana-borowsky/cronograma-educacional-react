import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ModalShell } from "@/components/ui/modal-shell"

const SignupModal = ({ onClose, onLoginClick }) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    onClose?.()
    onLoginClick?.()
  }

  return (
    <ModalShell title="Criar conta" subtitle="Preencha os dados abaixo para se cadastrar" onClose={onClose}>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium text-foreground">Nome completo</label>
          <Input type="text" id="name" name="name" placeholder="Ana Krestovozdvizhenski" required />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-foreground">E-mail</label>
          <Input type="email" id="email" name="email" placeholder="ana@gmail.com" required />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium text-foreground">Senha</label>
          <Input type="password" id="password" name="password" placeholder="••••••••••" required />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="confirm-password" className="text-sm font-medium text-foreground">Confirmar senha</label>
          <Input type="password" id="confirm-password" name="confirm-password" placeholder="••••••••••" required />
        </div>

        <Button type="submit" className="w-full mt-2" variant="yellow-primary">
          Cadastrar
        </Button>

        <p className="text-center text-sm text-muted-foreground pt-1">
          Já tem uma conta?{' '}
          <button type="button" onClick={onLoginClick || onClose} className="cursor-pointer text-yellow-600 font-semibold hover:underline">
            Faça login
          </button>
        </p>
      </form>
    </ModalShell>
  )
}

export default SignupModal
