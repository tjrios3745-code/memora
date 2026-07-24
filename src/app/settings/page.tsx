"use client";

import {
  AlertTriangle,
  Bell,
  Brain,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
  Monitor,
  Save,
  Shield,
  Trash2,
  UserRound,
} from "lucide-react";

import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useState,
} from "react";

import AppLayout from "@/components/layout/AppLayout";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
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
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-slate-400">
          Carregando configurações...
        </div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[270px_1fr]">
          <aside className="h-fit rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
            <SettingsMenuItem
              icon={<UserRound size={19} />}
              title="Perfil"
              active={activeSection === "profile"}
              onClick={() =>
                setActiveSection("profile")
              }
            />

            <SettingsMenuItem
              icon={<Shield size={19} />}
              title="Segurança"
              active={activeSection === "security"}
              onClick={() =>
                setActiveSection("security")
              }
            />

            <SettingsMenuItem
              icon={<Brain size={19} />}
              title="Inteligência artificial"
              active={activeSection === "ai"}
              onClick={() =>
                setActiveSection("ai")
              }
            />

            <SettingsMenuItem
              icon={<Monitor size={19} />}
              title="Aparência"
              active={activeSection === "appearance"}
              onClick={() =>
                setActiveSection("appearance")
              }
            />

            <SettingsMenuItem
              icon={<Bell size={19} />}
              title="Notificações"
              active={activeSection === "notifications"}
              onClick={() =>
                setActiveSection("notifications")
              }
            />

            <SettingsMenuItem
              icon={<Download size={19} />}
              title="Exportar dados"
              active={activeSection === "export"}
              onClick={() =>
                setActiveSection("export")
              }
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
              <AppearanceSection />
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
  const [name, setName] = useState(userName);
  const [email, setEmail] = useState(userEmail);

  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] =
    useState("");
  const [successMessage, setSuccessMessage] =
    useState("");

  useEffect(() => {
    setName(userName);
    setEmail(userEmail);
  }, [userEmail, userName]);

  async function handleSaveProfile(
    event: FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();

    const normalizedName = name.trim();
    const normalizedEmail = email
      .trim()
      .toLowerCase();

    setErrorMessage("");
    setSuccessMessage("");

    if (!normalizedName) {
      setErrorMessage(
        "Informe o nome da conta."
      );
      return;
    }

    if (!normalizedEmail) {
      setErrorMessage(
        "Informe o endereço de e-mail."
      );
      return;
    }

    try {
      setSaving(true);

      const nameChanged =
        normalizedName !== userName;

      const emailChanged =
        normalizedEmail !==
        userEmail.toLowerCase();

      if (!nameChanged && !emailChanged) {
        setSuccessMessage(
          "Nenhuma alteração foi identificada."
        );
        return;
      }

      if (nameChanged) {
        const { error } =
          await supabase.auth.updateUser({
            data: {
              name: normalizedName,
            },
          });

        if (error) {
          throw error;
        }
      }

      if (emailChanged) {
        const { error } =
          await supabase.auth.updateUser({
            email: normalizedEmail,
          });

        if (error) {
          throw error;
        }

        setSuccessMessage(
          "Dados atualizados. Verifique seu e-mail para confirmar a mudança do endereço de login."
        );
      } else {
        setSuccessMessage(
          "Nome atualizado com sucesso."
        );
      }

      window.setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (error) {
      console.error(
        "Erro ao atualizar perfil:",
        error
      );

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível atualizar o perfil."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-2xl font-bold text-white shadow-lg shadow-blue-950/30">
            {name.charAt(0).toUpperCase() || "U"}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              {name || "Usuário"}
            </h2>

            <p className="mt-1 text-slate-400">
              {email}
            </p>

            <span className="mt-3 inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
              Memora 0.9 RC
            </span>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="mb-7">
          <h2 className="text-xl font-semibold text-white">
            Informações da conta
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Altere o nome exibido no Memora ou
            solicite a mudança do e-mail utilizado
            no login.
          </p>
        </div>

        <form
          onSubmit={handleSaveProfile}
          className="space-y-5"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="profile-name"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Nome
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  id="profile-name"
                  type="text"
                  value={name}
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                  disabled={saving}
                  autoComplete="name"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 py-3 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 disabled:opacity-60"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                E-mail
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  id="profile-email"
                  type="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  disabled={saving}
                  autoComplete="email"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 py-3 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 disabled:opacity-60"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-amber-200">
            Ao alterar o e-mail, será necessário
            confirmar a mudança por uma mensagem enviada
            pelo Supabase.
          </div>

          {errorMessage && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0"
              />

              {successMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={18} />

            {saving
              ? "Salvando alterações..."
              : "Salvar alterações"}
          </button>
        </form>
      </section>
    </div>
  );
}
function SecuritySection() {
  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [savingPassword, setSavingPassword] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  async function handleChangePassword(
    event: FormEvent<HTMLFormElement>
  ): Promise<void> {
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
      setSavingPassword(true);

      const { error } = await updatePassword(
        newPassword
      );

      if (error) {
        throw error;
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
        error instanceof Error
          ? error.message
          : "Não foi possível alterar a senha."
      );
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <KeyRound size={23} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Alterar senha
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Crie uma nova senha segura para proteger
              o acesso à sua conta.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleChangePassword}
          className="mt-8 max-w-xl space-y-5"
        >
          <PasswordField
            id="new-password"
            label="Nova senha"
            value={newPassword}
            visible={showNewPassword}
            disabled={savingPassword}
            placeholder="Mínimo de 6 caracteres"
            onChange={setNewPassword}
            onToggleVisibility={() =>
              setShowNewPassword(
                (current) => !current
              )
            }
          />

          <PasswordField
            id="confirm-password"
            label="Confirmar nova senha"
            value={confirmPassword}
            visible={showConfirmPassword}
            disabled={savingPassword}
            placeholder="Digite novamente a nova senha"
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
            <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
              <CheckCircle2
                size={18}
                className="shrink-0"
              />

              {successMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={savingPassword}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <KeyRound size={18} />

            {savingPassword
              ? "Alterando senha..."
              : "Alterar senha"}
          </button>
        </form>
      </section>

      <TwoFactorSection />

      <DangerZone />
    </div>
  );
}

type PasswordFieldProps = {
  id: string;
  label: string;
  value: string;
  visible: boolean;
  disabled: boolean;
  placeholder: string;
  onChange: (value: string) => void;
  onToggleVisibility: () => void;
};

function PasswordField({
  id,
  label,
  value,
  visible,
  disabled,
  placeholder,
  onChange,
  onToggleVisibility,
}: PasswordFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-slate-300"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
          disabled={disabled}
          autoComplete="new-password"
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 pr-12 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
        />

        <button
          type="button"
          onClick={onToggleVisibility}
          disabled={disabled}
          aria-label={
            visible
              ? "Ocultar senha"
              : "Mostrar senha"
          }
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {visible ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}
        </button>
      </div>
    </div>
  );
}

function TwoFactorSection() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Autenticação em duas etapas
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Adicione uma camada extra de proteção
            ao acesso da sua conta.
          </p>
        </div>

        <button
          type="button"
          disabled
          className="shrink-0 rounded-xl border border-slate-800 px-5 py-3 text-sm font-medium text-slate-500"
        >
          Em breve
        </button>
      </div>
    </section>
  );
}
function DangerZone() {
  const [confirmationText, setConfirmationText] =
    useState("");

  const [modalOpen, setModalOpen] =
    useState(false);

  const [deleting, setDeleting] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const confirmationIsValid =
    confirmationText.trim().toUpperCase() ===
    "EXCLUIR";

  function handleOpenModal(): void {
    setConfirmationText("");
    setErrorMessage("");
    setModalOpen(true);
  }

  function handleCloseModal(): void {
    if (deleting) {
      return;
    }

    setModalOpen(false);
    setConfirmationText("");
    setErrorMessage("");
  }

  async function handleDeleteAccount(): Promise<void> {
    if (!confirmationIsValid) {
      setErrorMessage(
        'Digite a palavra "EXCLUIR" para confirmar.'
      );
      return;
    }

    const finalConfirmation = window.confirm(
      "Esta ação apagará permanentemente sua conta e todas as suas memórias. Deseja continuar?"
    );

    if (!finalConfirmation) {
      return;
    }

    try {
      setDeleting(true);
      setErrorMessage("");

const {
  data: sessionData,
  error: sessionError,
} = await supabase.auth.getSession();

if (
  sessionError ||
  !sessionData.session?.access_token
) {
  throw new Error(
    "Sessão não encontrada. Entre novamente antes de excluir a conta."
  );
}

const response = await fetch(
  "/api/account/delete",
  {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sessionData.session.access_token}`,
    },
  }
);

      const result = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(
          result.error ||
            "Não foi possível excluir a conta."
        );
      }

      await supabase.auth.signOut();

      window.location.href = "/";
    } catch (error) {
      console.error(
        "Erro ao excluir conta:",
        error
      );

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível excluir a conta."
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <section className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-400">
              <AlertTriangle size={23} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-red-300">
                Zona de risco
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                A exclusão da conta é permanente e não
                poderá ser desfeita. Todas as suas
                memórias, favoritos, arquivos e
                configurações serão removidos.
              </p>

              <div className="mt-5 rounded-xl border border-red-500/15 bg-slate-950/50 p-4">
                <p className="text-sm font-medium text-slate-300">
                  Serão excluídos:
                </p>

                <ul className="mt-3 space-y-2 text-sm text-slate-500">
                  <li>• Todas as memórias cadastradas</li>
                  <li>• Favoritos e histórico recente</li>
                  <li>• Arquivos e anexos enviados</li>
                  <li>• Dados do perfil e configurações</li>
                  <li>• Acesso definitivo à conta</li>
                </ul>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleOpenModal}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-300 transition hover:border-red-500/50 hover:bg-red-500/20"
          >
            <Trash2 size={18} />
            Excluir conta
          </button>
        </div>
      </section>

      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-account-title"
            className="w-full max-w-lg rounded-3xl border border-red-500/20 bg-slate-900 p-6 shadow-2xl sm:p-8"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <AlertTriangle size={24} />
              </div>

              <div>
                <h2
                  id="delete-account-title"
                  className="text-2xl font-bold text-white"
                >
                  Excluir conta permanentemente
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Esta ação não poderá ser desfeita.
                  Seus dados serão removidos
                  permanentemente do Memora.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4">
              <p className="text-sm leading-6 text-red-200">
                Para confirmar, digite{" "}
                <strong>EXCLUIR</strong> no campo
                abaixo.
              </p>
            </div>

            <div className="mt-5">
              <label
                htmlFor="delete-account-confirmation"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Confirmação
              </label>

              <input
                id="delete-account-confirmation"
                type="text"
                value={confirmationText}
                onChange={(event) => {
                  setConfirmationText(
                    event.target.value
                  );

                  setErrorMessage("");
                }}
                disabled={deleting}
                autoComplete="off"
                placeholder="Digite EXCLUIR"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white uppercase outline-none transition placeholder:normal-case placeholder:text-slate-600 focus:border-red-500 disabled:opacity-60"
              />
            </div>

            {errorMessage && (
              <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {errorMessage}
              </div>
            )}

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleCloseModal}
                disabled={deleting}
                className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white disabled:opacity-50"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={
                  deleting ||
                  !confirmationIsValid
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={18} />

                {deleting
                  ? "Excluindo conta..."
                  : "Excluir permanentemente"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AppearanceSection() {

  const { theme, setTheme } = useTheme();

  return (

    <section className="space-y-6">

      <div>

        <h2 className="text-3xl font-bold text-white">
          Aparência
        </h2>

        <p className="mt-2 text-slate-400">
          Personalize o visual do Memora.
        </p>

      </div>

      <ThemeCard
        title="Seguir o sistema"
        description="O Memora acompanha automaticamente o tema do Windows."
        active={theme === "system"}
        onClick={() => setTheme("system")}
      />

      <ThemeCard
        title="Tema Escuro"
        description="Ideal para ambientes escuros."
        active={theme === "dark"}
        onClick={() => setTheme("dark")}
      />

      <ThemeCard
        title="Tema Claro"
        description="Ideal para ambientes iluminados."
        active={theme === "light"}
        onClick={() => setTheme("light")}
      />

    </section>

  );

}

type ThemeCardProps = {

  title: string;

  description: string;

  active: boolean;

  onClick: () => void;

};

function ThemeCard({

  title,

  description,

  active,

  onClick,

}: ThemeCardProps) {

  return (

    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl border p-6 text-left transition

      ${
        active
          ? "border-blue-500 bg-blue-500/10"
          : "border-slate-800 bg-slate-900/60 hover:border-blue-400"
      }`}
    >

      <div className="flex items-start justify-between">

        <div>

          <h3 className="text-lg font-semibold text-white">

            {title}

          </h3>

          <p className="mt-2 text-sm text-slate-400">

            {description}

          </p>

        </div>

        {active && (

          <CheckCircle2
            size={24}
            className="text-blue-400"
          />

        )}

      </div>

    </button>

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
    <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
        {icon}
      </div>

      <h2 className="mt-6 text-2xl font-bold text-white">
        {title}
      </h2>

      <p className="mt-3 max-w-2xl leading-7 text-slate-500">
        {description}
      </p>

      <span className="mt-6 inline-flex rounded-full border border-slate-800 bg-slate-950 px-4 py-2 text-sm text-slate-500">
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
          : "text-slate-400 hover:bg-slate-800 hover:text-white"
      }`}
    >
      {icon}
      {title}
    </button>
  );
}