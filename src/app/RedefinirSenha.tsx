import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { InputField } from "../components/Input";
import { AUTH } from "../config/constants";
import { authService } from "../services/authService";

export function RedefinirSenha() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token") ?? "";

    const [password, setPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [notice, setNotice] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validate = () => {
        const nextErrors: Record<string, string> = {};

        if (!password) {
            nextErrors.password = "A nova senha é obrigatória";
        } else if (!password.trim() || !AUTH.PASSWORD_REGEX.test(password)) {
            nextErrors.password = "Senha deve ter de 8 a 16 caracteres, com letra maiúscula, minúscula, número e caractere especial.";
        }

        if (!confirmation) {
            nextErrors.confirmation = "Confirme sua nova senha";
        } else if (password !== confirmation) {
            nextErrors.confirmation = "As senhas não estão iguais. Digite-as novamente.";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setNotice("");

        if (!token) {
            setNotice("Link de redefinição inválido ou sem token. Solicite um novo link.");
            return;
        }

        if (!validate()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await authService.resetPassword(token, password);
            setNotice(response.message || "Senha redefinida com sucesso. Você já pode entrar com a nova senha.");
            setPassword("");
            setConfirmation("");
            setErrors({});
        } catch (error) {
            setNotice(
                error instanceof Error
                    ? error.message
                    : "Não foi possível redefinir a senha. Tente novamente."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const passwordTooltip = (
        <>
            <p className="mb-1 font-semibold">A senha deve conter:</p>
            <ul className="list-disc space-y-0.5 pl-4">
                <li>Entre 8 e 16 caracteres</li>
                <li>Letras maiúsculas e minúsculas</li>
                <li>Ao menos um número</li>
                <li>Ao menos um caractere especial (!, @, #, $, %, &, *, -, _)</li>
            </ul>
        </>
    );

    return (
        <main className="flex min-h-screen flex-col ">
            <Header />

            <section className="flex w-full flex-grow items-center justify-center bg-white px-4 py-8 sm:px-6">
                <div className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-[#073989] bg-white shadow-[0_8px_18px_rgba(0,0,0,0.25)] md:grid-cols-[1fr_1.05fr]">
                    <div className="order-2 text-black flex flex-col justify-center bg-[#ECE8E8] p-6 text-left sm:p-8 lg:p-10 md:order-1">
                        <h1 className="mb-2 text-2xl font-bold leading-tight sm:text-3xl">
                            Informe a nova senha
                        </h1>
                        <p className="mb-5 text-sm leading-5">
                            Digite sua nova senha e, em seguida, digite a nova senha mais uma vez.
                        </p>

                        <form onSubmit={handleSubmit} noValidate className="flex flex-col">
                            <div className="[&_label]:!text-xs [&_label]:!font-normal [&_input]:!h-7 [&_input]:!border-[#999] [&_input]:!bg-white [&_input]:!text-sm">
                                <InputField
                                    id="new-password"
                                    label="Nova Senha"
                                    type="password"
                                    value={password}
                                    onChange={(event) => {
                                        setPassword(event.target.value);
                                        setNotice("");
                                    }}
                                    placeholder="Digite sua senha"
                                    error={errors.password}
                                    forceShowError={Boolean(errors.password)}
                                    tooltip={passwordTooltip}
                                    maxLength={AUTH.MAX_PASSWORD_LENGTH}
                                    showPasswordToggle
                                    required
                                />
                            </div>

                            <div className="mt-2 [&_label]:!text-xs [&_label]:!font-normal [&_input]:!h-7 [&_input]:!border-[#999] [&_input]:!bg-white [&_input]:!text-sm">
                                <InputField
                                    id="confirm-password"
                                    label="Confirme a senha"
                                    type="password"
                                    value={confirmation}
                                    onChange={(event) => {
                                        setConfirmation(event.target.value);
                                        setNotice("");
                                    }}
                                    placeholder="Confirme sua senha"
                                    error={errors.confirmation}
                                    forceShowError={Boolean(errors.confirmation)}
                                    maxLength={AUTH.MAX_PASSWORD_LENGTH}
                                    showPasswordToggle
                                    required
                                />
                            </div>

                            {notice && (
                                <p role="status" aria-live="polite" className="mt-3 text-sm text-[#073989]">
                                    {notice}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="mt-5 self-center rounded-md bg-[#1058CC] px-7 py-2 font-semibold text-white transition-colors hover:bg-[#073989] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#073989] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting ? "Redefinindo..." : "Redefinir senha"}
                            </button>

                            <Link to="/" className="mt-3 self-center text-sm text-[#1058CC] hover:underline">
                                Voltar ao login
                            </Link>
                        </form>
                    </div>

                    <div className="relative order-1 min-h-48 sm:min-h-64 md:order-2 md:min-h-[336px]">
                        <img
                            src="/campus-russas.png"
                            alt="Prédio do Campus Russas da UFC"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
