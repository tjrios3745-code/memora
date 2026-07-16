"use client";

import {
  Bell,
  Brain,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Monitor,
  Shield,
  UserRound,
} from "lucide-react";

import {
  FormEvent,
  ReactNode,
  useState,
} from "react";

import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/useAuth";
import { updatePassword } from "@/services/authService";

type SettingsSection =
  | "profile"
  | "security"
  | "ai"
  | "appearance"
  | "notifications"
  | "export";

export default function SettingsPage() {
  const { user, loading } = useAuth();

  const [activeSection, setActiveSection] =
    useState<SettingsSection>("profile");

  const userName =
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Usuário";

  const userEmail = user?.email || "";

  return (
    <AppLayout title="Configurações">
      {loading ? (
        <p className="text-zinc-400">
          Carregando configurações...
        </p>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[260px_1fr]">
          <aside className="h-fit rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3">
            <SettingsMenuItem
              icon={<UserRound size={19} />}
              title="Perfil"
              active={activeSection === "profile"}
              onClick={() => setActiveSection("profile")}
            />

            <SettingsMenuItem
              icon={<Shield size={19} />}
              title="Segurança"
              active={activeSection === "security"}
              onClick={() => setActiveSection("security")}
            />

            <SettingsMenuItem
              icon={<Brain size={19} />}
              title="Inteligência artificial"
              active={activeSection === "ai"}
              onClick={() => setActiveSection("ai")}
            />

            <SettingsMenuItem
              icon={<Monitor size={19} />}
              title="Aparência"
              active={activeSection === "appearance"}
              onClick={() => setActiveSection("appearance")}
            />

            <SettingsMenuItem
              icon={<Bell size={19} />}
              title="Notificações"
              active={activeSection === "notifications"}
              onClick={() => setActiveSection("notifications")}
            />

            <SettingsMenuItem
              icon={<Download size={19} />}
              title="Exportar dados"
              active={activeSection === "export"}
              onClick={() => setActiveSection("export")}
            />
          </aside>

          <div>
            {activeSection === "profile" && (
              <ProfileSection
                userName={userName}
                userEmail={userEmail}
              />
            )}

            {activeSection === "security" && (
              <SecuritySection />
            )}

            {activeSection === "ai" && (
              <ComingSoonSection
                icon={<Brain size={26} />}
                title="Inteligência artificial"
                description="Aqui você poderá configurar o Memora AI, modelos, preferências e recursos inteligentes."
              />
            )}

            {activeSection === "appearance" && (
              <ComingSoonSection
                icon={<Monitor size={26} />}
                title="Aparência"
                description="Em breve você poderá escolher tema escuro, claro ou automático."
              />
            )}

            {activeSection === "notifications" && (
              <ComingSoonSection
                icon={<Bell size={26} />}
                title="Notificações"
                description="Em breve você poderá configurar lembretes, alertas e comunicações do Memora."
              />
            )}

            {activeSection === "export" && (
              <ComingSoonSection
                icon={<Download size={26} />}
                title="Exportar dados"
                description="Em breve você poderá baixar suas memórias em JSON, Markdown ou PDF."
              />
            )}
          </div>
        </div>
      )}
    </AppLayout>
  );
}

type ProfileSectionProps = {
  userName: string;
  userEmail: string;
};

function ProfileSection({
  userName,
  userEmail,
}: ProfileSectionProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-2xl font-bold text-white">
            {userName.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              {userName}
            </h2>

            <p className="mt-1 text-zinc-400">
              {userEmail}
            </p>

            <span className="mt-3 inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
              Memora Beta
            </span>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white">
            Informações da conta
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Confira os dados vinculados à sua conta.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Nome
            </label>

            <input
              type="text"
              value={userName}
              readOnly
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-zinc-300 outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              E-mail
            </label>

            <input
              type="email"
              value={userEmail}
              readOnly
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-zinc-300 outline-none"
            />
          </div>
        </div>
      </section>

      <DangerZone />
    </div>
  );
}

function SecuritySection() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  async function handleChangePassword(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    if (!newPassword || !confirmPassword) {
      setErrorMessage(
        "Preencha a nova senha e a confirmação."
      );
      return;
    }

    if (newPassword.length < 6) {
      setErrorMessage(
        "A nova senha deve ter pelo menos 6 caracteres."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage(
        "As senhas informadas não são iguais."
      );
      return;
    }

    try {
      setLoading(true);

      const { error } = await updatePassword(
        newPassword
      );

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      setNewPassword("");
      setConfirmPassword("");

      setSuccessMessage(
        "Senha alterada com sucesso."
      );
    } catch (error) {
      console.error(
        "Erro ao alterar senha:",
        error
      );

      setErrorMessage(
        "Não foi possível alterar a senha. Tente novamente."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <KeyRound size={23} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Alterar senha
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Crie uma senha segura com pelo menos 6
              caracteres.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleChangePassword}
          className="mt-8 max-w-xl space-y-5"
        >
          <PasswordInput
            label="Nova senha"
            value={newPassword}
            showPassword={showNewPassword}
            disabled={loading}
            onChange={setNewPassword}
            onToggleVisibility={() =>
              setShowNewPassword(
                (current) => !current
              )
            }
          />

          <PasswordInput
            label="Confirmar nova senha"
            value={confirmPassword}
            showPassword={showConfirmPassword}
            disabled={loading}
            onChange={setConfirmPassword}
            onToggleVisibility={() =>
              setShowConfirmPassword(
                (current) => !current
              )
            }
          />

          {errorMessage && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-300">
              <CheckCircle2 size={18} />
              {successMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Alterando senha..."
              : "Alterar senha"}
          </button>
        </form>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Autenticação em duas etapas
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Adicione uma camada extra de proteção à sua
              conta.
            </p>
          </div>

          <button
            type="button"
            disabled
            className="rounded-xl border border-zinc-800 px-5 py-3 text-sm font-medium text-zinc-500"
          >
            Em breve
          </button>
        </div>
      </section>

      <DangerZone />
    </div>
  );
}

type PasswordInputProps = {
  label: string;
  value: string;
  showPassword: boolean;
  disabled: boolean;
  onChange: (value: string) => void;
  onToggleVisibility: () => void;
};

function PasswordInput({
  label,
  value,
  showPassword,
  disabled,
  onChange,
  onToggleVisibility,
}: PasswordInputProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </label>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
          disabled={disabled}
          autoComplete="new-password"
          placeholder="Mínimo de 6 caracteres"
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 pr-12 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
        />

        <button
          type="button"
          onClick={onToggleVisibility}
          aria-label={
            showPassword
              ? "Ocultar senha"
              : "Mostrar senha"
          }
          className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 transition hover:text-white"
        >
          {showPassword ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}
        </button>
      </div>
    </div>
  );
}

function DangerZone() {
  return (
    <section className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
      <h2 className="text-xl font-semibold text-red-300">
        Zona de risco
      </h2>

      <p className="mt-2 text-sm leading-6 text-zinc-500">
        A exclusão permanente será ativada depois que
        implementarmos exportação, confirmação de identidade
        e remoção segura dos dados.
      </p>

      <button
        type="button"
        disabled
        className="mt-5 rounded-xl bg-red-600/30 px-5 py-3 text-sm font-medium text-red-300"
      >
        Excluir conta — em breve
      </button>
    </section>
  );
}

type ComingSoonSectionProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

function ComingSoonSection({
  icon,
  title,
  description,
}: ComingSoonSectionProps) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
        {icon}
      </div>

      <h2 className="mt-6 text-2xl font-bold text-white">
        {title}
      </h2>

      <p className="mt-3 max-w-2xl leading-7 text-zinc-500">
        {description}
      </p>

      <span className="mt-6 inline-flex rounded-full border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm text-zinc-500">
        Disponível em breve
      </span>
    </section>
  );
}

type SettingsMenuItemProps = {
  icon: ReactNode;
  title: string;
  active: boolean;
  onClick: () => void;
};

function SettingsMenuItem({
  icon,
  title,
  active,
  onClick,
}: SettingsMenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
        active
          ? "bg-blue-600 text-white"
          : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
      }`}
    >
      {icon}
      {title}
    </button>
  );
}