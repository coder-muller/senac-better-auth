import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RegisterForm } from "@/components/forms/register-form";

export default function Register() {
    return (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>
                    Seja bem-vindo
                </CardTitle>
                <CardDescription>
                    Crie sua conta para continuar
                </CardDescription>
            </CardHeader>
            <CardContent>
                <RegisterForm />
            </CardContent>
        </Card>
    )
}