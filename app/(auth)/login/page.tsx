import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LoginForm } from "@/components/forms/login-form";

export default function Login() {
    return (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>
                    Bem-vindo de volta
                </CardTitle>
                <CardDescription>
                    Faça login para continuar
                </CardDescription>
            </CardHeader>
            <CardContent>
                <LoginForm />
            </CardContent>
        </Card>
    )
}